
document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // AIVENSYS LOGO FOUR-PART ENTRY ANIMATION
    // =========================================

    const logo = document.getElementById("aivensysAnimatedLogo");

    const topPart = document.getElementById("logoTopPart");
    const rightPart = document.getElementById("logoRightPart");
    const leftPart = document.getElementById("logoLeftPart");
    const centerPart = document.getElementById("logoCenterPart");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (logo && topPart && rightPart && leftPart && centerPart) {

        const logoParts = [
            {
                element: topPart,
                from: "translateY(-110px)",
                delay: 0
            },
            {
                element: rightPart,
                from: "translateX(110px)",
                delay: 180
            },
            {
                element: leftPart,
                from: "translateX(-110px)",
                delay: 360
            },
            {
                element: centerPart,
                from: "translateY(110px)",
                delay: 540
            }
        ];

        if (reducedMotion) {

            logoParts.forEach(part => {
                part.element.style.opacity = "1";
            });

        } else {

            const animations = logoParts.map(part => {

                return part.element.animate(
                    [
                        {
                            opacity: 0,
                            transform: part.from
                        },
                        {
                            opacity: 1,
                            transform: "translate(0, 0)"
                        }
                    ],
                    {
                        duration: 1000,
                        delay: part.delay,
                        easing: "cubic-bezier(.22, 1, .36, 1)",
                        fill: "both"
                    }
                );

            });

            // After all four parts join, start gentle floating

            Promise.all(
                animations.map(animation => animation.finished)
            ).then(() => {

                logo.animate(
                    [
                        { transform: "translateY(0px)" },
                        { transform: "translateY(-7px)" },
                        { transform: "translateY(0px)" }
                    ],
                    {
                        duration: 3500,
                        iterations: Infinity,
                        easing: "ease-in-out"
                    }
                );

            });

        }

    }


    // =========================================
    // HERO TYPEWRITER (LEFT TEXT)
    // =========================================

    const typeTarget = document.getElementById("heroTypewriter");

    if (typeTarget) {

        const words = [
            "App Development",
            "Website Development",
            "Software Development"
        ];

        if (reducedMotion) {

            typeTarget.textContent = words[0];

        } else {

            let wordIndex = 0;
            let charIndex = words[0].length; // start with full first word (already in HTML)
            let isDeleting = true;
            let started = false;

            const type = () => {

                const current = words[wordIndex];

                if (isDeleting) {
                    charIndex--;
                    typeTarget.textContent = current.slice(0, charIndex);
                } else {
                    charIndex++;
                    typeTarget.textContent = current.slice(0, charIndex);
                }

                let delay = isDeleting ? 40 : 85;

                if (!isDeleting && charIndex === current.length) {
                    delay = 1600;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    delay = 350;
                }

                setTimeout(type, delay);
            };

            // Pause on the first word, then start the cycle
            setTimeout(type, 1400);

        }

    }


    // =========================================
    // MOBILE MENU (SIDE DRAWER)
    // =========================================

    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const menuOverlay = document.getElementById("menuOverlay");
    const menuClose = document.getElementById("menuClose");

    if (menuBtn && mobileMenu) {

        const openMenu = () => {
            mobileMenu.classList.add("open");
            if (menuOverlay) menuOverlay.classList.add("open");
            menuBtn.setAttribute("aria-expanded", "true");
            document.body.classList.add("drawer-open");
        };

        const closeMenu = () => {
            mobileMenu.classList.remove("open");
            if (menuOverlay) menuOverlay.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            document.body.classList.remove("drawer-open");
        };

        menuBtn.addEventListener("click", () => {
            if (mobileMenu.classList.contains("open")) closeMenu();
            else openMenu();
        });

        if (menuClose) menuClose.addEventListener("click", closeMenu);
        if (menuOverlay) menuOverlay.addEventListener("click", closeMenu);

        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && mobileMenu.classList.contains("open")) closeMenu();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth >= 768) closeMenu();
        });

    }


    // =========================================
    // REVEAL SECTIONS ON SCROLL
    // =========================================

    const revealElements = document.querySelectorAll(".reveal");

    if (revealElements.length) {

        if ("IntersectionObserver" in window) {

            const revealObserver = new IntersectionObserver((entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                        setTimeout(() => {
                            entry.target.classList.add("revealed");
                            entry.target.style.willChange = "auto";
                        }, 850);

                    }

                });

            }, {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            });

            revealElements.forEach(el => revealObserver.observe(el));

        } else {

            // Fallback: show everything
            revealElements.forEach(el => el.classList.add("show"));

        }

    }


    // =========================================
    // HERO BACKGROUND: INTERACTIVE PARTICLES + FLOWER RAIN
    // =========================================

    const canvas = document.getElementById("heroParticles");
    const ctx = canvas ? canvas.getContext("2d") : null;

    if (canvas && ctx) {

        const particleColors = ["#108AD9", "#9308A7", "#F67B0B", "#D92B9B"];
        const flowerColors = [
            "#108AD9", // cyan blue
            "#087BD9", // blue
            "#9308A7", // purple
            "#D92B9B", // pink
            "#F67B0B", // orange
            "#08C9E8"  // light cyan
        ];

        let particles = [];
        let flowers = [];
        let width = 0;
        let height = 0;

        const mouse = { x: -1000, y: -1000 };

        function makeFlower(startAbove) {
            return {
                x: Math.random() * width,
                y: startAbove ? -Math.random() * height - 40 : Math.random() * height,
                size: 7 + Math.random() * 9,
                speed: 0.5 + Math.random() * 1.1,
                sway: 0.4 + Math.random() * 1.2,
                swaySpeed: 0.008 + Math.random() * 0.018,
                phase: Math.random() * Math.PI * 2,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.015,
                petals: 5 + (Math.random() > 0.7 ? 1 : 0),
                alpha: 0.55 + Math.random() * 0.35,
                color: flowerColors[Math.floor(Math.random() * flowerColors.length)]
            };
        }

        function initBackground() {
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const totalParticles = Math.min(110, Math.floor(width * height / 7500));
            particles = Array.from({ length: totalParticles }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                size: Math.random() * 2 + 1,
                color: particleColors[Math.floor(Math.random() * particleColors.length)]
            }));

            const totalFlowers = Math.min(36, Math.max(16, Math.floor(width * height / 30000)));
            flowers = Array.from({ length: totalFlowers }, () => makeFlower(false));
        }

        // Cursor tracking
        const heroSection = document.getElementById("home");

        if (heroSection) {
            heroSection.addEventListener("pointermove", function(e) {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;

                // Subtle parallax for the faceted hero mark
                const box = heroSection.getBoundingClientRect();
                heroSection.style.setProperty("--px", ((e.clientX - box.left) / box.width * 2 - 1).toFixed(3));
                heroSection.style.setProperty("--py", ((e.clientY - box.top) / box.height * 2 - 1).toFixed(3));
            });

            heroSection.addEventListener("pointerleave", function() {
                mouse.x = -1000;
                mouse.y = -1000;
                heroSection.style.setProperty("--px", "0");
                heroSection.style.setProperty("--py", "0");
            });
        }

        function drawFlower(f) {
            ctx.save();
            ctx.translate(f.x, f.y);
            ctx.rotate(f.rotation);
            ctx.globalAlpha = f.alpha;

            // soft glow
            ctx.beginPath();
            ctx.arc(0, 0, f.size * 1.15, 0, Math.PI * 2);
            ctx.fillStyle = f.color;
            ctx.globalAlpha = f.alpha * 0.12;
            ctx.fill();
            ctx.globalAlpha = f.alpha;

            // petals
            for (let i = 0; i < f.petals; i++) {
                ctx.save();
                ctx.rotate((Math.PI * 2 / f.petals) * i);
                ctx.beginPath();
                ctx.ellipse(0, -f.size * 0.62, f.size * 0.42, f.size * 0.68, 0, 0, Math.PI * 2);
                ctx.fillStyle = f.color;
                ctx.fill();
                ctx.restore();
            }

            // center
            ctx.beginPath();
            ctx.arc(0, 0, f.size * 0.28, 0, Math.PI * 2);
            ctx.fillStyle = "#FFF7D6";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(0, 0, f.size * 0.12, 0, Math.PI * 2);
            ctx.fillStyle = "#F67B0B";
            ctx.fill();

            ctx.restore();
        }

        function animateBackground() {
            ctx.clearRect(0, 0, width, height);

            // INTERACTIVE PARTICLES + LINES (original behavior)
            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const distance = Math.hypot(dx, dy);

                if (distance < 150 && distance > 0) {
                    const force = (150 - distance) / 150;
                    p.x -= dx / distance * force * 1.2;
                    p.y -= dy / distance * force * 1.2;
                }

                // Connect nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const other = particles[j];
                    const d = Math.hypot(p.x - other.x, p.y - other.y);
                    if (d < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(other.x, other.y);
                        const darkBg = document.documentElement.classList.contains("dark");
                        ctx.strokeStyle = darkBg ? "#6FA8FF" : "#7785B9";
                        ctx.globalAlpha = (1 - d / 120) * (darkBg ? 0.38 : 0.25);
                        ctx.lineWidth = 1;
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                }

                // Connect particles with cursor
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = "#9308A7";
                    ctx.globalAlpha = (1 - distance / 150) * 0.5;
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }

                // Draw dot
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = 0.6;
                ctx.fill();
                ctx.globalAlpha = 1;
            });

            // FALLING FLOWERS
            flowers.forEach((f, i) => {
                f.y += f.speed;
                f.phase += f.swaySpeed;
                f.x += Math.sin(f.phase) * f.sway * 0.35;
                f.rotation += f.rotSpeed;

                if (f.y - f.size * 2 > height) {
                    flowers[i] = makeFlower(true);
                }

                drawFlower(flowers[i]);
            });

            requestAnimationFrame(animateBackground);
        }

        initBackground();
        window.addEventListener("resize", initBackground);
        animateBackground();
    }


    // =========================================
    // FAQ ACCORDION
    // =========================================

    const faqItems = document.querySelectorAll(".faq-item");

    if (faqItems.length) {
        // Open first item by default
        faqItems[0].classList.add("open");

        faqItems.forEach(item => {
            const toggle = item.querySelector(".faq-toggle");
            if (!toggle) return;

            toggle.addEventListener("click", () => {
                const isOpen = item.classList.contains("open");

                faqItems.forEach(i => i.classList.remove("open"));
                if (!isOpen) item.classList.add("open");
            });
        });
    }


    // =========================================
    // LIGHT / DARK MODE TOGGLE
    // =========================================

    const themeButtons = document.querySelectorAll("[data-theme-toggle]");
    const rootElement = document.documentElement;

    function syncThemeButtons() {
        const isDark = rootElement.classList.contains("dark");
        themeButtons.forEach(btn => btn.setAttribute("aria-pressed", String(isDark)));
    }

    syncThemeButtons();

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    themeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const isDark = rootElement.classList.toggle("dark");
            try {
                localStorage.setItem("aivensys-theme", isDark ? "dark" : "light");
            } catch (e) {}
            syncThemeButtons();
        });
    });


    // =========================================
    // REPLAY HERO "A" FOUR-FACET ENTRY ANIMATION
    // (on refresh and on back/forward cache restore)
    // =========================================

    function replayHeroFacets() {
        document.querySelectorAll(".stage .facet").forEach(facet => {
            facet.style.animation = "none";
            void facet.getBoundingClientRect();
            facet.style.animation = "";
        });
    }

    window.addEventListener("pageshow", (event) => {
        if (event.persisted) replayHeroFacets();
    });

});




