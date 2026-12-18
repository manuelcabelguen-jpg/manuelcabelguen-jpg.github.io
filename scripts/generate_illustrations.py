#!/usr/bin/env python3
"""
CARTOGRAFFECT — Reproducible Editorial Illustration Generator (Nano Banana 3).

Generates web-optimized progressive JPEG editorial illustrations from
scripts/illustrations_manifest.json using the Google Gen AI SDK
(models/gemini-nano-banana-3) and Pillow.

Usage:
    python scripts/generate_illustrations.py
    python scripts/generate_illustrations.py --only 01-boussole-interieure --force
    python scripts/generate_illustrations.py --dry-run
    python scripts/generate_illustrations.py --write-dimensions
"""
from __future__ import annotations

import argparse
import io
import json
import sys
import time
from pathlib import Path
from typing import Any

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MANIFEST = Path(__file__).resolve().parent / "illustrations_manifest.json"
BG_RGB = (255, 255, 255)  # #ffffff archival paper canvas


def extract_image_bytes(response: Any) -> bytes | None:
    """Extract the final rendered image bytes, preferring non-thought parts."""
    candidates = getattr(response, "candidates", None) or []
    preferred: list[bytes] = []
    fallback: list[bytes] = []
    for cand in candidates:
        content = getattr(cand, "content", None)
        parts = getattr(content, "parts", None) or []
        for part in parts:
            inline = getattr(part, "inline_data", None)
            data = getattr(inline, "data", None) if inline else None
            if not data:
                continue
            if getattr(part, "thought", False):
                fallback.append(data)
            else:
                preferred.append(data)
    if preferred:
        return preferred[-1]
    if fallback:
        return fallback[-1]
    return None


def save_web_jpeg(raw_bytes: bytes, dest: Path, max_width: int) -> tuple[int, int, int]:
    """Convert raw image bytes to a crisp progressive 4:4:4 JPEG composited on #070b14."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(io.BytesIO(raw_bytes)) as img:
        if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
            rgba = img.convert("RGBA")
            canvas = Image.new("RGB", rgba.size, BG_RGB)
            canvas.paste(rgba, mask=rgba.split()[-1])
            rgb = canvas
        else:
            rgb = img.convert("RGB")

        if max_width > 0 and rgb.width > max_width:
            ratio = max_width / float(rgb.width)
            new_height = max(1, int(round(rgb.height * ratio)))
            rgb = rgb.resize((max_width, new_height), Image.Resampling.LANCZOS)

        rgb.save(
            dest,
            format="JPEG",
            quality=90,
            optimize=True,
            progressive=True,
            subsampling=0,
        )
        width, height = rgb.size
    size_bytes = dest.stat().st_size
    return width, height, size_bytes


def generate_single(
    client: Any,
    types_mod: Any,
    model_id: str,
    full_prompt: str,
    aspect_ratio: str,
) -> bytes:
    """Call Nano Banana 3 with graceful ImageConfig fallback and transient retry."""
    configs_to_try = [
        types_mod.GenerateContentConfig(
            response_modalities=["IMAGE"],
            image_config=types_mod.ImageConfig(
                aspect_ratio=aspect_ratio,
                image_size="2K",
            ),
        ),
        types_mod.GenerateContentConfig(
            response_modalities=["IMAGE"],
            image_config=types_mod.ImageConfig(
                aspect_ratio=aspect_ratio,
                image_size="1K",
            ),
        ),
        types_mod.GenerateContentConfig(
            response_modalities=["IMAGE"],
            image_config=types_mod.ImageConfig(
                aspect_ratio=aspect_ratio,
            ),
        ),
    ]

    last_err: Exception | None = None
    for cfg_idx, cfg in enumerate(configs_to_try):
        for attempt in range(1, 4):
            try:
                response = client.models.generate_content(
                    model=model_id,
                    contents=full_prompt,
                    config=cfg,
                )
                raw = extract_image_bytes(response)
                if raw:
                    return raw
                last_err = RuntimeError("Model response contained no image bytes.")
                time.sleep(2 * attempt)
            except Exception as exc:  # noqa: BLE001
                last_err = exc
                msg = str(exc)
                # Retry transient rate-limit / service errors with exponential backoff
                if any(code in msg for code in ("429", "503", "500", "RESOURCE_EXHAUSTED", "UNAVAILABLE")):
                    delay = 3 * (2 ** (attempt - 1))
                    print(f"    [retry {attempt}/3] transient API error, waiting {delay}s...", file=sys.stderr)
                    time.sleep(delay)
                    continue
                # On 400 / invalid argument, try the next fallback ImageConfig
                if ("400" in msg or "INVALID_ARGUMENT" in msg) and cfg_idx < len(configs_to_try) - 1:
                    print(f"    [fallback] ImageConfig variant {cfg_idx + 1} rejected; trying simpler config...", file=sys.stderr)
                    break
                raise
    raise RuntimeError(f"Failed to generate image after fallbacks: {last_err}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate CARTOGRAFFECT editorial illustrations via Gemini Nano Banana 3."
    )
    parser.add_argument(
        "--manifest",
        type=Path,
        default=DEFAULT_MANIFEST,
        help="Path to illustrations_manifest.json",
    )
    parser.add_argument(
        "--only",
        nargs="+",
        metavar="ID",
        help="Generate only the specified illustration ID(s)",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite existing generated files",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print resolved prompts and targets without calling the API",
    )
    parser.add_argument(
        "--write-dimensions",
        action="store_true",
        help="Write actual pixel dimensions to assets/illustrations/dimensions.json",
    )
    args = parser.parse_args()

    if not args.manifest.exists():
        print(f"ERROR: Manifest not found: {args.manifest}", file=sys.stderr)
        return 1

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    model_id: str = manifest["model"]
    style_prefix: str = manifest["style_prefix"].strip()
    output_dir = ROOT / manifest.get("output_dir", "assets/illustrations")
    items: list[dict[str, Any]] = manifest["items"]

    if args.only:
        wanted = set(args.only)
        known = {it["id"] for it in items}
        unknown = sorted(wanted - known)
        if unknown:
            print(f"ERROR: Unknown illustration ID(s): {', '.join(unknown)}", file=sys.stderr)
            return 1
        selected = [it for it in items if it["id"] in wanted]
    else:
        selected = items

    if args.dry_run:
        print(f"Model: {model_id}")
        print(f"Output dir: {output_dir}")
        for it in selected:
            dest = output_dir / it["filename"]
            print(f"- {it['id']} -> {dest.relative_to(ROOT)} ({it['aspect_ratio']}, max_w={it['max_width']})")
            print(f"  Prompt: {style_prefix} {it['prompt'][:140]}...")
        return 0

    from google import genai
    from google.genai import types

    client = genai.Client()

    results: list[dict[str, Any]] = []
    for idx, it in enumerate(selected, 1):
        dest = output_dir / it["filename"]
        if dest.exists() and not args.force:
            with Image.open(dest) as existing:
                w, h = existing.size
            kb = dest.stat().st_size / 1024.0
            print(f"[{idx}/{len(selected)}] SKIP (exists) {it['id']} -> {dest.name} ({w}x{h}, {kb:.1f} KB)")
            results.append({"id": it["id"], "filename": it["filename"], "width": w, "height": h, "kb": round(kb, 1)})
            continue

        full_prompt = f"{style_prefix}\n\nScene brief: {it['prompt']}"
        print(f"[{idx}/{len(selected)}] GENERATING {it['id']} ({it['aspect_ratio']}) via {model_id}...", flush=True)
        raw = generate_single(client, types, model_id, full_prompt, it["aspect_ratio"])
        w, h, size_bytes = save_web_jpeg(raw, dest, int(it.get("max_width", 1400)))
        kb = size_bytes / 1024.0
        print(f"    OK -> {dest.name} ({w}x{h}, {kb:.1f} KB)", flush=True)
        results.append({"id": it["id"], "filename": it["filename"], "width": w, "height": h, "kb": round(kb, 1)})

    if args.write_dimensions:
        dims: dict[str, dict[str, Any]] = {}
        for it in items:
            p = output_dir / it["filename"]
            if p.exists():
                with Image.open(p) as im:
                    w, h = im.size
                dims[it["id"]] = {
                    "filename": it["filename"],
                    "width": w,
                    "height": h,
                    "kb": round(p.stat().st_size / 1024.0, 1),
                }
        dims_path = output_dir / "dimensions.json"
        dims_path.parent.mkdir(parents=True, exist_ok=True)
        dims_path.write_text(json.dumps(dims, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote dimensions metadata to {dims_path.relative_to(ROOT)}")

    print("\nSummary:")
    for r in results:
        print(f"  {r['id']:32s} {r['filename']:36s} {r['width']}x{r['height']} ({r['kb']} KB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
