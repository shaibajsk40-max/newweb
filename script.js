
/* =========================================
   MIND OF BILLIONAIR
   PREMIUM JAVASCRIPT
========================================= */


/* =========================================
   1. WEBSITE LOADER
========================================= */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        if (window.gsap) {

            gsap.to(loader, {
                opacity: 0,
                duration: 0.8,
                delay: 1.2,
                onComplete: function () {
                    loader.style.display = "none";
                    startHeroAnimation();
                }
            });

        } else {

            setTimeout(() => {
                loader.style.display = "none";
                startHeroAnimation();
            }, 1500);

        }

    } else {
        startHeroAnimation();
    }

});


/* =========================================
   2. MOBILE NAVIGATION MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu after clicking a link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

}


/* =========================================
   3. FLOATING BACKGROUND PARTICLES
========================================= */

const particlesContainer = document.getElementById("particles");

if (particlesContainer) {

    const totalParticles = window.innerWidth < 768 ? 18 : 35;

    for (let i = 0; i < totalParticles; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";

        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDelay =
            Math.random() * 8 + "s";

        particle.style.animationDuration =
            (5 + Math.random() * 8) + "s";

        particlesContainer.appendChild(particle);

    }

}


/* =========================================
   4. HERO GSAP ANIMATION
========================================= */

function startHeroAnimation() {

    if (!window.gsap) return;

    gsap.from(".hero-badge", {

        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"

    });


    gsap.from(".hero h1", {

        y: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power4.out"

    });


    gsap.from(".hero-description", {

        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.5

    });


    gsap.from(".hero-buttons a", {

        y: 25,
        opacity: 0,
        duration: 0.8,
        delay: 0.7,
        stagger: 0.2

    });


    gsap.from(".hero-visual", {

        x: 80,
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        delay: 0.4,
        ease: "power3.out"

    });


    gsap.from(".floating-card", {

        y: 40,
        opacity: 0,
        duration: 1,
        delay: 1,
        stagger: 0.3

    });

}


/* =========================================
   5. MOUSE FOLLOW LIGHTING
========================================= */

const backgroundGlow = document.querySelector(".background-glow");

if (backgroundGlow && window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", function (event) {

        const x = event.clientX;
        const y = event.clientY;

        backgroundGlow.style.left = (x - 300) + "px";

        backgroundGlow.style.top = (y - 300) + "px";

    });

}


/* =========================================
   6. 3D HERO MOUSE MOVEMENT
========================================= */

const heroVisual = document.querySelector(".hero-visual");

const heroObject = document.querySelector(".hero-object");

if (
    heroVisual &&
    heroObject &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    heroVisual.addEventListener("mousemove", function (event) {

        const rect = heroVisual.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;

        const centerY = rect.height / 2;

        const rotateY = (x - centerX) / 20;

        const rotateX = (centerY - y) / 20;

        heroObject.style.animation = "none";

        heroObject.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(-20deg)`;

    });


    heroVisual.addEventListener("mouseleave", function () {

        heroObject.style.transform = "";

        heroObject.style.animation = "";

    });

}


/* =========================================
   7. BUTTON HOVER EFFECT
========================================= */

const magneticButtons = document.querySelectorAll(
    ".primary-button, .secondary-button, .nav-button"
);

if (window.matchMedia("(pointer: fine)").matches) {

    magneticButtons.forEach(button => {

        button.addEventListener("mousemove", function (event) {

            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left - rect.width / 2;

            const y = event.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.08}px, ${y * 0.08}px)`;

        });


        button.addEventListener("mouseleave", function () {

            button.style.transform = "";

        });

    });

}


/* =========================================
   8. SMOOTH NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});


/* =========================================
   9. GSAP SCROLL TRIGGER SETUP
========================================= */

if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

}


/* =========================================
   10. CONSOLE BRAND MESSAGE
========================================= */

console.log(
    "%c MIND OF BILLIONAIR ",
    "background:#063d30;color:#d9bd7b;font-size:20px;font-weight:bold;padding:12px;"
);

console.log(
    "Think Bigger. Learn Smarter. Build Your Future."
);
