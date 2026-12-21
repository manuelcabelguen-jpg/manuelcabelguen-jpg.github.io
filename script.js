/**
 * CARTOGRAFFECT • Système de modélisation géométrique des affects
 * Manuel Cabelguen, Ph. D. en psychologie, psychologue clinicien • OPIC n° 1233199
 */
document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // ============================================================
    // Universal Sticky Tabs Navigation & Section Scrollspy
    // ============================================================
    function initStickyTabsAndScrollspy() {
        const tabs = document.querySelectorAll('.sticky-tab-btn');
        let sections = document.querySelectorAll('.page-section');
        const dots = document.querySelectorAll('.floating-dot');
        const tabsTrack = document.querySelector('.sticky-tabs-track');

        if (!sections.length && (dots.length || tabs.length)) {
            const targets = [];
            dots.forEach(d => {
                const t = d.getAttribute('data-target');
                if (t && t.startsWith('#') && !targets.includes(t)) targets.push(t);
            });
            tabs.forEach(tab => {
                const t = tab.getAttribute('href');
                if (t && t.startsWith('#') && !targets.includes(t)) targets.push(t);
            });
            if (targets.length) {
                try {
                    sections = document.querySelectorAll(targets.join(','));
                } catch(e) {}
            }
        }

        function scrollToAnchor(targetId, event) {
            if (!targetId || targetId.length < 2 || !targetId.startsWith('#')) return;
            let targetEl = null;
            try {
                targetEl = document.querySelector(targetId);
            } catch (e) {
                return;
            }
            if (!targetEl) return;

            event.preventDefault();
            const headerOffset = document.getElementById('stickySummaryNav') ? 150 : 88;
            const elementPosition = targetEl.getBoundingClientRect().top;
            const offsetPosition = Math.max(0, elementPosition + window.pageYOffset - headerOffset);
            window.scrollTo({
                top: offsetPosition,
                behavior: prefersReducedMotion() ? "auto" : "smooth"
            });
            history.pushState(null, null, targetId);
        }

        // Smooth click handler on in-page section links (always active, even without sticky tabs)
        document.querySelectorAll('main a[href^="#"]:not(.sticky-tab-btn)').forEach(link => {
            link.addEventListener('click', (e) => {
                scrollToAnchor(link.getAttribute('href'), e);
            });
        });

        if (!sections.length || (!tabs.length && !dots.length)) return;

        // Smooth click handler on tabs
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                scrollToAnchor(tab.getAttribute('href'), e);
            });
        });

        // Smooth click on floating dots
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                scrollToAnchor(dot.getAttribute('data-target'), e);
            });
        });

        // Scrollspy with IntersectionObserver
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -40% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = '#' + entry.target.id;
                    
                    // Update tabs
                    tabs.forEach(tab => {
                        const href = tab.getAttribute('href');
                        if (href === id) {
                            tab.classList.add('active');
                            // Scroll tab into view horizontally inside container
                            if (tabsTrack) {
                                const tabLeft = tab.offsetLeft;
                                const tabWidth = tab.offsetWidth;
                                const trackWidth = tabsTrack.offsetWidth;
                                tabsTrack.scrollTo({
                                    left: tabLeft - (trackWidth / 2) + (tabWidth / 2),
                                    behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                                });
                            }
                        } else {
                            tab.classList.remove('active');
                        }
                    });

                    // Update dots
                    dots.forEach(dot => {
                        const target = dot.getAttribute('data-target');
                        if (target === id) {
                            dot.classList.add('active');
                        } else {
                            dot.classList.remove('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(sec => observer.observe(sec));
    }

    // Initialize once DOM is ready or after main content reveals
    initStickyTabsAndScrollspy();
    window.initStickyTabsAndScrollspy = initStickyTabsAndScrollspy;

    // ============================================================
    // BENTO SPOTLIGHT & CURSOR GLOW
    // ============================================================
    function initSpotlights() {
        document.querySelectorAll('.bento-card, .spotlight-card').forEach(card => {
            if (card.dataset.spotlightInit) return;
            card.dataset.spotlightInit = 'true';
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
        });
    }
    initSpotlights();
    window.initSpotlights = initSpotlights;

    // ============================================================
    // TOP EDITORIAL SCROLL PROGRESS BAR
    // ============================================================
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    if (scrollProgressBar) {
        let ticking = false;
        const updateProgress = () => {
            ticking = false;
            const doc = document.documentElement;
            const maxScroll = doc.scrollHeight - window.innerHeight;
            const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
            scrollProgressBar.style.transform = `scaleX(${ratio})`;
        };
        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateProgress);
            }
        }, { passive: true });
        window.addEventListener('resize', updateProgress, { passive: true });
        updateProgress();
    }
});

