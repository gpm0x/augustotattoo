(function () {
    'use strict';

    /* ─── PRELOADER ──────────────────────────────────────── */
    const preloader      = document.getElementById('preloader');
    const preloaderTitle = document.getElementById('preloader-title');
    'AUGUSTO TATTOO'.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? ' ' : char;
        span.style.animationDelay = (i * 0.07 + 0.2) + 's';
        preloaderTitle.appendChild(span);
    });

    function hidePreloader() {
        preloader.classList.add('hide');
        document.body.classList.remove('preloading');
        preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
    }

    const preloaderTimer = setTimeout(hidePreloader, 2600);
    window.addEventListener('load', () => {
        clearTimeout(preloaderTimer);
        setTimeout(hidePreloader, 800);
    });

    /* ─── NAVBAR SCROLL ──────────────────────────────────── */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    /* ─── MOBILE MENU ────────────────────────────────────── */
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    let menuOpen = false;

    function toggleMenu() {
        menuOpen = !menuOpen;
        hamburger.classList.toggle('active', menuOpen);
        mobileMenu.classList.toggle('open', menuOpen);
        navbar.classList.toggle('menu-open', menuOpen);
        hamburger.setAttribute('aria-expanded', menuOpen);
        document.body.style.overflow = menuOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => { if (menuOpen) toggleMenu(); });
    });

    /* ─── PORTFOLIO TILT GRID ──────────────────────────── */
    const portfolioItems = [
        { src: 'image/snapinsta.com.br-69fe9cf3d2ac3.jpg', category: 'blackwork',  tag: 'Blackwork',  title: 'Dark Forest'      },
        { src: 'image/snapinsta.com.br-69fe9d16dae63.jpg', category: 'realismo',   tag: 'Realismo',   title: 'Eye of the Storm' },
        { src: 'image/snapinsta.com.br-69fe9d1c20500.jpg', category: 'geometrico', tag: 'Geométrico', title: 'Sacred Geometry'  },
        { src: 'image/snapinsta.com.br-69fe9d3743265.jpg', category: 'fineline',   tag: 'Fine Line',  title: 'Botanical Study'  },
        { src: 'image/snapinsta.com.br-69fe9d38a5399.jpg', category: 'blackwork',  tag: 'Blackwork',  title: 'Solar Eclipse'    },
        { src: 'image/snapinsta.com.br-69fe9d3a491f7.jpg', category: 'realismo',   tag: 'Realismo',   title: 'Portrait Study'   },
        { src: 'image/snapinsta.com.br-69fe9d81ad3d8.jpg', category: 'geometrico', tag: 'Geométrico', title: 'Mandala Code'     },
        { src: 'image/snapinsta.com.br-69fe9d837b863.jpg', category: 'fineline',   tag: 'Fine Line',  title: 'Fine Flora'       },
        { src: 'image/snapinsta.com.br-69fe9dce0b6c1.jpg', category: 'blackwork',  tag: 'Blackwork',  title: 'Shadow Wolf'      },
    ];

    const portfolioGrid = document.getElementById('portfolio-grid');
    const filterBtns    = document.querySelectorAll('.filter-btn');
    const hasHover      = window.matchMedia('(hover: hover)').matches;

    function attachTilt(card) {
        if (!hasHover) return;
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--ratio-x', ((e.clientX - r.left) / r.width  - 0.5).toFixed(3));
            card.style.setProperty('--ratio-y', ((e.clientY - r.top)  / r.height - 0.5).toFixed(3));
        });
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--ratio-x', 0);
            card.style.setProperty('--ratio-y', 0);
        });
    }

    function buildGrid(items) {
        if (!portfolioGrid) return;
        if (items.length === 0) {
            portfolioGrid.innerHTML = '<p style="color:var(--grey);text-align:center;padding:3rem;grid-column:1/-1;">Nenhum trabalho nesta categoria.</p>';
            return;
        }
        portfolioGrid.innerHTML = items.map(item => `
            <div class="tilt-card" role="listitem" aria-label="${item.tag} — ${item.title}" style="--ratio-x:0;--ratio-y:0;">
                <img src="${item.src}" alt="${item.tag} — ${item.title}" loading="lazy" />
                <div class="tilt-card-layer">
                    <div class="tilt-card-overlay">
                        <span class="tilt-card-tag">${item.tag}</span>
                        <span class="tilt-card-title">${item.title}</span>
                    </div>
                </div>
            </div>
        `).join('');
        portfolioGrid.querySelectorAll('.tilt-card').forEach(attachTilt);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter   = btn.dataset.filter;
            const filtered = filter === 'all'
                ? portfolioItems
                : portfolioItems.filter(it => it.category === filter);
            buildGrid(filtered);
        });
    });

    buildGrid(portfolioItems);

    /* ─── INTERSECTION OBSERVER — REVEAL ─────────────────── */
    const revealEls   = document.querySelectorAll('.reveal');
    const dividers    = document.querySelectorAll('.divider');
    const processLine = document.getElementById('process-line');

    const revealObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                revealObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObs.observe(el));

    const dividerObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('revealed');
                dividerObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.5 });

    dividers.forEach(d => dividerObs.observe(d));

    if (processLine) {
        const processObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    processLine.classList.add('revealed');
                    processObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.3 });
        processObs.observe(processLine.closest('.process-steps'));
    }

    /* ─── COUNTERS ───────────────────────────────────────── */
    const counters = document.querySelectorAll('.counter');

    function animateCounter(el) {
        const target   = parseInt(el.dataset.target, 10);
        const suffix   = el.dataset.suffix || '';
        const duration = 1800;
        const t0       = performance.now();
        (function update(now) {
            const p = Math.min((now - t0) / duration, 1);
            const e = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.floor(e * target) + suffix;
            if (p < 1) requestAnimationFrame(update);
            else el.textContent = target + suffix;
        })(performance.now());
    }

    const counterObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                animateCounter(e.target);
                counterObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObs.observe(c));

    /* ─── PARALLAX ──────────────────────────────────────── */
    const heroBg      = document.getElementById('hero-bg');
    const heroContent = document.getElementById('hero-content');

    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        if (heroBg)      heroBg.style.transform      = `translateY(${sy * 0.35}px)`;
        if (heroContent) heroContent.style.transform = `translateY(${sy * 0.18}px)`;
    }, { passive: true });

    /* ─── MAGNETIC BUTTONS ──────────────────────────────── */
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.magnetic').forEach(wrap => {
            const inner = wrap.querySelector('.magnetic-inner');
            if (!inner) return;
            wrap.addEventListener('mousemove', e => {
                const r = wrap.getBoundingClientRect();
                const x = e.clientX - r.left - r.width  / 2;
                const y = e.clientY - r.top  - r.height / 2;
                inner.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
            });
            wrap.addEventListener('mouseleave', () => {
                inner.style.transform  = '';
                inner.style.transition = 'transform .5s cubic-bezier(.23,1,.32,1)';
            });
            wrap.addEventListener('mouseenter', () => {
                inner.style.transition = 'transform .15s ease';
            });
        });
    }

    /* ─── HERO PARTICLES ─────────────────────────────────── */
    const particlesCont = document.getElementById('hero-particles');
    if (particlesCont) {
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('span');
            p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--dur:${4+Math.random()*6}s;--delay:${-Math.random()*6}s;`;
            particlesCont.appendChild(p);
        }
    }

    /* ─── FOUNDER VIDEO MODAL ───────────────────────────── */
    const videoModal      = document.getElementById('video-modal');
    const videoModalClose = document.getElementById('video-modal-close');
    const videoModalBack  = document.getElementById('video-modal-backdrop');
    const btnOpenVideo    = document.getElementById('btn-open-video');
    const founderVid      = document.getElementById('founder-vid');
    const fvideoOverlay   = document.getElementById('fvideo-overlay');
    const fvideoPlay      = document.getElementById('fvideo-play');

    function openVideoModal() {
        const introOverlay = document.getElementById('video-intro-overlay');
        const introClose   = document.getElementById('video-intro-close');
        const introBar     = document.getElementById('video-intro-bar');

        if (!introOverlay) { _startVideo(); return; }

        document.body.style.overflow = 'hidden';
        introOverlay.classList.add('active');
        introOverlay.setAttribute('aria-hidden', 'false');

        /* trigger text animation on next paint */
        requestAnimationFrame(() => requestAnimationFrame(() => {
            introOverlay.classList.add('text-visible');
        }));

        /* start progress bar after 250ms */
        const barTimer   = setTimeout(() => introOverlay.classList.add('counting'), 250);
        /* open video after 3s */
        const videoTimer = setTimeout(() => { _closeIntro(); _startVideo(); }, 3000);

        function _onIntroClose() {
            clearTimeout(barTimer);
            clearTimeout(videoTimer);
            _closeIntro();
        }

        if (introClose) introClose.addEventListener('click', _onIntroClose, { once: true });

        function _closeIntro() {
            introOverlay.classList.remove('active', 'text-visible', 'counting');
            introOverlay.setAttribute('aria-hidden', 'true');
            if (introBar) {
                introBar.style.transition = 'none';
                introBar.style.width      = '0%';
                setTimeout(() => { introBar.style.transition = ''; introBar.style.width = ''; }, 60);
            }
            document.body.style.overflow = menuOpen ? 'hidden' : '';
        }

        function _startVideo() {
            videoModal.classList.add('open');
            videoModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            if (founderVid) {
                founderVid.play();
                if (fvideoOverlay) fvideoOverlay.classList.add('hidden');
            }
        }
    }

    function closeVideoModal() {
        videoModal.classList.remove('open');
        videoModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        if (founderVid) {
            founderVid.pause();
            founderVid.currentTime = 0;
            if (fvideoOverlay) fvideoOverlay.classList.remove('hidden');
        }
    }

    if (btnOpenVideo) btnOpenVideo.addEventListener('click', openVideoModal);
    if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
    if (videoModalBack) videoModalBack.addEventListener('click', closeVideoModal);

    if (founderVid && fvideoOverlay && fvideoPlay) {
        fvideoPlay.addEventListener('click', () => {
            founderVid.play();
            fvideoOverlay.classList.add('hidden');
        });
        founderVid.addEventListener('click', () => {
            if (!founderVid.paused) {
                founderVid.pause();
                fvideoOverlay.classList.remove('hidden');
            }
        });
        founderVid.addEventListener('ended', () => {
            fvideoOverlay.classList.remove('hidden');
            founderVid.currentTime = 0;
        });
    }

    /* ─── SMOOTH SCROLL ─────────────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ─── KEYBOARD NAV (Escape fecha intro, modal e menu) ── */
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            const introOverlay = document.getElementById('video-intro-overlay');
            if (introOverlay && introOverlay.classList.contains('active')) {
                document.getElementById('video-intro-close')?.click();
            } else if (videoModal && videoModal.classList.contains('open')) {
                closeVideoModal();
            } else if (menuOpen) {
                toggleMenu();
            }
        }
    });

})();
