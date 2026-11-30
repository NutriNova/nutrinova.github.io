document.addEventListener('DOMContentLoaded', () => {

    // 1. Funcionalidad del Menú Móvil
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = navLinks.querySelectorAll('a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // 2. Animaciones al hacer Scroll
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // 3. Vídeo de presentación: horizontal en escritorio, vertical en móvil
    const promoVideo = document.getElementById('promo-video');
    const mobileVideoQuery = window.matchMedia('(max-width: 768px)');

    if (promoVideo) {
        let videoInView = false;

        const setPromoSource = () => {
            const src = mobileVideoQuery.matches ? 'assets/NutriNovaVertical.mp4' : 'assets/NutriNovaHorizontal.mp4';
            const poster = mobileVideoQuery.matches ? 'assets/poster-vertical.webp' : 'assets/poster-horizontal.webp';

            if (promoVideo.dataset.src === src) return;

            promoVideo.dataset.src = src;
            promoVideo.poster = poster;
            promoVideo.src = src;
            promoVideo.load();

            if (videoInView) {
                promoVideo.play().catch(() => {});
            }
        };

        setPromoSource();

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                videoInView = entry.isIntersecting;
                if (videoInView) {
                    promoVideo.play().catch(() => {});
                } else {
                    promoVideo.pause();
                }
            });
        }, { threshold: 0.4 });

        videoObserver.observe(promoVideo);

        if (mobileVideoQuery.addEventListener) {
            mobileVideoQuery.addEventListener('change', setPromoSource);
        } else {
            mobileVideoQuery.addListener(setPromoSource);
        }
    }

    // 4. Efecto Parallax 3D para el Móvil Liquid Glass
    const heroArea = document.getElementById('hero-3d-area');
    const phoneWrapper = document.getElementById('phone-tilt');

    if (heroArea && phoneWrapper && matchMedia('(pointer:fine)').matches) {
        heroArea.addEventListener('mousemove', (e) => {
            const rect = heroArea.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;

            phoneWrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        heroArea.addEventListener('mouseleave', () => {
            phoneWrapper.style.transform = `rotateX(0deg) rotateY(0deg)`;
        });
    }

    // 5. Feedback táctil
    const interactiveBtns = document.querySelectorAll('.btn-interactive');
    interactiveBtns.forEach(btn => {
        btn.addEventListener('touchstart', () => {
            btn.style.transform = 'scale(0.92)';
        }, {passive: true});

        btn.addEventListener('touchend', () => {
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        }, {passive: true});
    });

    // 6. Scroll suave (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
