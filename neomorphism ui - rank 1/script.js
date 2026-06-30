document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- Smooth Anchor Scrolling ---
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

    // --- Entry Animations ---
    const tl = gsap.timeline();
    
    tl.fromTo(".hero-text > *", 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
    )
    .fromTo(".hero-img-wrap",
        { scale: 0.8, opacity: 0, rotation: -10 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: "elastic.out(1, 0.5)" },
        "-=0.5"
    )
    .fromTo(".floating-circle",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, stagger: 0.2, ease: "back.out(1.7)" },
        "-=1"
    );


    // --- ScrollTriggers ---

    // Floating Parallax Elements
    const paraElements = document.querySelectorAll('.para-element');
    paraElements.forEach(el => {
        const speed = el.getAttribute('data-speed');
        gsap.to(el, {
            y: () => window.innerHeight * speed,
            ease: "none",
            scrollTrigger: {
                trigger: "#home",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // General Reveal Fade Up
    const reveals = document.querySelectorAll('.gs-reveal');
    reveals.forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, y: 50 },
            {
                opacity: 1, y: 0, duration: 1, ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%"
                }
            }
        );
    });

    // Skills Stagger & Bar Fill Animation
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        const skillItems = document.querySelectorAll('.gs-stagger');
        const skillBars = document.querySelectorAll('.skill-bar');

        const skillsTl = gsap.timeline({
            scrollTrigger: {
                trigger: skillsSection,
                start: "top 75%"
            }
        });

        // Stagger the skill boxes popping in
        skillsTl.fromTo(skillItems,
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.5)" }
        );

        // Animate the widths of the bars
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            skillsTl.to(bar, { width: width, duration: 1, ease: "power2.out" }, "-=0.5");
        });
    }

});
