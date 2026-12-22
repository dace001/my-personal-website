console.log("Dace website loaded");

// MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.textContent = isOpen ? "X" : "≡";
        menuToggle.setAttribute("aria-expanded", isOpen);
    })

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        menuToggle.textContent = "≡";
        menuToggle.setAttribute("aria-expanded", "false");
        })
    })
}

// TYPING ANIMATION
const typingText = document.getElementById("typing-text");

if (typingText) {
    const words = [
        "Technology Enthusiast",
        "Creative Thinker",
        "Future Innovator",
        "Lifelong Learner",
        "Problem Solver",
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = 0;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = 
            currentWord.substring(0,charIndex);
         
        let speed = deleting ? 50 : 100;
        
        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1500;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
    console.log("Typing animation started");
} else {
    console.error("Typing element not found");
}

// SOCIAL ANIMATION 
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target);
        }
    })
})

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
})

// COPYRIGHT 2026
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// CONTACT FORM //
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector("button[type='submit']");
        submitButton.disabled = true;
        formStatus.className = "form-status";
        formStatus.textContent = "Sending..."

        try {
            const response = await fetch(contactForm.action, {
                method:"POST",
                body: new FormData(contactForm),
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                formStatus.textContent = "Thanks! Your message has been sent.";
                formStatus.classList.add("success");
                contactForm.reset();
            } else {
                formStatus.textContent = "Something went wrong. Please try again or email me directly";
                formStatus.classList.add("error");
            }
        } catch (error) {
            formStatus.textContent = "Network error. Please check your connection and try again";
            formStatus.classList.add("error");
        }

        submitButton.disabled = false;
    })
}