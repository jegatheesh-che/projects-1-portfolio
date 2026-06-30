document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // --- Loading Sequence ---
    const tl = gsap.timeline();

    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    tl.to(".loader-text", {
        yPercent: -100,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power4.inOut"
    })
    .to(".loader", {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
            document.body.style.overflow = "auto"; // Re-enable scrolling
        }
    }, "-=0.5")
    // Hero Animations
    .from(".hero-image", {
        scale: 1.2,
        duration: 2,
        ease: "power3.out"
    }, "-=1")
    .from(".hero-title-line", {
        yPercent: 100,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out"
    }, "-=1.5")
    .to(".hero-subtitle", {
        opacity: 1,
        y: -20,
        duration: 1,
        ease: "power3.out"
    }, "-=1")
    .from(".navbar", {
        yPercent: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=1.5");

    // --- Scroll Animations ---

    // 1. Hero Parallax
    gsap.to(".hero-image", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 2. Text Reveal Headers (Slide up clipping mask)
    const revealTextElements = document.querySelectorAll(".reveal-text");
    revealTextElements.forEach(el => {
        gsap.to(el, {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
            y: 0,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%", // Trigger when the top of the element hits 85% of the viewport height
            }
        });
    });

    // 3. Fade in blocks (About text, Footer content)
    const fadeElements = document.querySelectorAll(".reveal-fade");
    fadeElements.forEach(el => {
        gsap.from(el, {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%"
            }
        });
    });

    // 4. About Image Parallax
    gsap.to(".about-image", {
        yPercent: -20, // Moves up inside its container as you scroll down
        ease: "none",
        scrollTrigger: {
            trigger: ".about-image-wrapper",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // 5. Gallery Curtain Reveals & Parallax
    const galleryItems = document.querySelectorAll(".gallery-item");
    
    galleryItems.forEach(item => {
        const curtain = item.querySelector(".curtain");
        const img = item.querySelector("img");

        // Curtain slide away
        gsap.to(curtain, {
            scaleY: 0,
            duration: 1.5,
            ease: "power4.inOut",
            scrollTrigger: {
                trigger: item,
                start: "top 80%"
            }
        });

        // Image Parallax within the card
        gsap.to(img, {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});
