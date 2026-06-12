document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('back-to-top');

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Mobile navigation
    function closeMobileNav() {
        if (!mobileNavToggle || !primaryNav) return;
        mobileNavToggle.classList.remove('is-open');
        primaryNav.classList.remove('is-open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
    }

    if (mobileNavToggle && primaryNav) {
        mobileNavToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.toggle('is-open');
            mobileNavToggle.classList.toggle('is-open', isOpen);
            mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
            document.body.classList.toggle('nav-open', isOpen);
        });

        document.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', closeMobileNav);
        });

        document.addEventListener('click', (event) => {
            const clickedInsideNav = primaryNav.contains(event.target);
            const clickedToggle = mobileNavToggle.contains(event.target);
            if (!clickedInsideNav && !clickedToggle) {
                closeMobileNav();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 992) {
                closeMobileNav();
            }
        });
    }

    // Hero subtitle rotation
    const subtitleRotator = document.getElementById('subtitle-rotator');
    const subtitleTitles = [
        'Chartered Banker',
        'FinTech Academic',
        'Business Consultant',
        'Learning & Development Consultant',
        'Global Educator',
        'Banking Strategist'
    ];
    if (subtitleRotator) {
        let subtitleIndex = 0;
        setInterval(() => {
            subtitleIndex = (subtitleIndex + 1) % subtitleTitles.length;
            subtitleRotator.classList.remove('is-changing');
            void subtitleRotator.offsetWidth;
            subtitleRotator.textContent = subtitleTitles[subtitleIndex];
            subtitleRotator.classList.add('is-changing');
        }, 2400);
    }

    // Hero particle generator
    const particleHost = document.getElementById('hero-particles');
    if (particleHost) {
        const particleCount = window.innerWidth < 768 ? 18 : 34;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('span');
            particle.className = 'hero-particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.setProperty('--duration', `${10 + Math.random() * 14}s`);
            particle.style.setProperty('--delay', `${Math.random() * 6}s`);
            particle.style.setProperty('--driftX', `${Math.random() * 180 - 90}px`);
            particleHost.appendChild(particle);
        }
    }

    // Hero portrait particle generator
    const imageParticleHost = document.getElementById('hero-image-particles');
    if (imageParticleHost) {
        for (let i = 0; i < 18; i++) {
            const particle = document.createElement('span');
            particle.className = 'hero-image-particle';
            const size = Math.random() * 5 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.setProperty('--duration', `${4 + Math.random() * 5}s`);
            particle.style.setProperty('--delay', `${Math.random() * 4}s`);
            imageParticleHost.appendChild(particle);
        }
    }

    // Hero mouse parallax
    const heroSection = document.getElementById('hero');
    const heroParallaxRoot = document.getElementById('hero-parallax-root');
    const parallaxTargets = heroParallaxRoot ? heroParallaxRoot.querySelectorAll('.parallax-item') : [];
    if (heroSection && heroParallaxRoot && parallaxTargets.length && window.matchMedia('(pointer: fine)').matches) {
        heroSection.addEventListener('mousemove', (event) => {
            const rect = heroSection.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            parallaxTargets.forEach((target) => {
                const depth = parseFloat(target.getAttribute('data-depth') || '12');
                target.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
            });
        });

        heroSection.addEventListener('mouseleave', () => {
            parallaxTargets.forEach((target) => {
                target.style.transform = 'translate3d(0, 0, 0)';
            });
        });
    }

    // Portrait tilt effect
    const portraitShell = document.getElementById('hero-portrait-shell');
    if (portraitShell && window.matchMedia('(pointer: fine)').matches) {
        portraitShell.addEventListener('mousemove', (event) => {
            const rect = portraitShell.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            portraitShell.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translate3d(${(x * 6).toFixed(1)}px, ${(y * 6).toFixed(1)}px, 0)`;
        });
        portraitShell.addEventListener('mouseleave', () => {
            portraitShell.style.transform = 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
        });
    }

    // Magnetic buttons
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    magneticButtons.forEach((button) => {
        button.addEventListener('mousemove', (event) => {
            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            button.style.transform = `translate3d(${x * 0.18}px, ${y * 0.26}px, 0)`;
        });
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate3d(0, 0, 0)';
        });
    });

    // Custom Cursor
    const cursor = document.querySelector('.cursor-glow');
    if (window.matchMedia("(pointer: fine)").matches && cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        const interactives = document.querySelectorAll('a, button, .competency-tag, .impact-stat, .magnetic-btn, .social-icon');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '60px';
                cursor.style.height = '60px';
                cursor.style.backgroundColor = 'rgba(201, 168, 76, 0.15)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '30px';
                cursor.style.height = '30px';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // Animated Counters
    const counters = document.querySelectorAll('.achievement-counter[data-target]');
    if (counters.length) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const duration = 1800;
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        counter.textContent = Math.floor(eased * target);
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    }

                    requestAnimationFrame(updateCounter);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.3 });

        counters.forEach(c => counterObserver.observe(c));
    }

    // Glass Header & Active Section Highlight
    const header = document.querySelector('.glass-header');
    const sections = document.querySelectorAll('.section-block');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Header style on scroll
        if (window.scrollY > 50) {
            header.style.padding = '5px 0';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.padding = '10px 0';
            header.style.boxShadow = 'none';
        }

        // Active Section Highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });

        // Reading progress + back to top
        const scrollTop = window.scrollY;
        const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;
        if (scrollProgressBar) {
            scrollProgressBar.style.width = `${Math.min(progress, 100)}%`;
        }
        if (backToTop) {
            backToTop.classList.toggle('is-visible', scrollTop > 520);
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Initialize scroll-dependent UI state
    window.dispatchEvent(new Event('scroll'));
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Map marker hover interactions
    const mapMarkers = document.querySelectorAll('.map-marker');
    const impactCards = document.querySelectorAll('.impact-location-card');
    mapMarkers.forEach(marker => {
        const country = marker.getAttribute('data-country');
        marker.addEventListener('mouseenter', () => {
            impactCards.forEach(card => {
                if (card.getAttribute('data-for') === country) {
                    card.style.background = 'rgba(201, 168, 76, 0.08)';
                    card.style.borderColor = 'rgba(201, 168, 76, 0.3)';
                }
            });
        });
        marker.addEventListener('mouseleave', () => {
            impactCards.forEach(card => {
                card.style.background = '';
                card.style.borderColor = '';
            });
        });
    });

    impactCards.forEach(card => {
        const country = card.getAttribute('data-for');
        card.addEventListener('mouseenter', () => {
            mapMarkers.forEach(marker => {
                if (marker.getAttribute('data-country') === country) {
                    marker.querySelector('.marker-dot').style.transform = 'scale(1.4)';
                    marker.querySelector('.marker-dot').style.boxShadow = '0 0 20px rgba(201, 168, 76, 0.8)';
                }
            });
        });
        card.addEventListener('mouseleave', () => {
            mapMarkers.forEach(marker => {
                if (marker.getAttribute('data-country') === country) {
                    marker.querySelector('.marker-dot').style.transform = '';
                    marker.querySelector('.marker-dot').style.boxShadow = '';
                }
            });
        });
    });

    // Contact form removed: replaced by resume download panel.
});
