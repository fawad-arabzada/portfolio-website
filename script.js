document.addEventListener("DOMContentLoaded", function() {

    // --- AOS Animation Initialization ---
    AOS.init({
        duration: 1000,
        once: true
    });

    // --- Typewriter Effect Logic (Smoother Loop with Cursor) ---
    const textToType = "Fawad Arabzada";
    const typeWriterElement = document.getElementById('typewriter-text');
    const cursorElement = document.querySelector('.cursor'); // Get the cursor
    let i = 0;
    let isDeleting = false;

    function typeWriter() {
        if (!typeWriterElement || !cursorElement) return;
        
        const currentText = textToType.substring(0, i);
        typeWriterElement.innerHTML = currentText;

        // --- Speed Controls ---
        let typeSpeed = 200; // Typing speed (200ms)

        if (isDeleting) {
            typeSpeed = 80; 
        }

        if (!isDeleting && i === textToType.length) {
            // Finished typing entire name. Pause before deleting.
            typeSpeed = 2500; // Longer pause (2.5 seconds)
            isDeleting = true;
            cursorElement.style.animationPlayState = 'paused'; // Pause cursor blink
        } else if (isDeleting && i === 0) {
            // Finished deleting. Switch to typing immediately.
            isDeleting = false;
            typeSpeed = 200; // Pause before starting 'F'
            cursorElement.style.animationPlayState = 'running'; // Resume cursor blink
        } else {
            // Ensure cursor blinks during typing/deleting
            cursorElement.style.animationPlayState = 'running'; 
        }

        if (isDeleting) {
            i--;
        } else {
            i++;
        }

        setTimeout(typeWriter, typeSpeed);
    }

    // Start Typewriter
    if (typeWriterElement) {
        typeWriter();
    }

    // --- Mobile Navigation Menu Logic ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.getElementById("navMenu");
    // Select ALL anchor links (navbar, hero btn, about btn, etc.)
    const allLinks = document.querySelectorAll('a[href^="#"]'); 

    function toggleMenu() {
        navMenu.classList.toggle("active");
        
        const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
        hamburger.setAttribute("aria-expanded", !isExpanded);

        const icon = hamburger.querySelector("i");
        if (navMenu.classList.contains("active")) {
            // Change icon to X
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            // Change icon back to bars
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    }

    function closeMenu() {
        navMenu.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
        
        const icon = hamburger.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }

    if (hamburger) {
        hamburger.addEventListener("click", toggleMenu);
    }

    // --- Smooth Scrolling & Mobile Menu Link Handling ---
    allLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.startsWith('mailto') || href.startsWith('tel')) {
                // Ignore hash-only links or external links/mailtos
                return; 
            }

            e.preventDefault(); // Stop default jump behavior

            const targetElement = document.querySelector(href);

            if (targetElement) {
                // Scroll smoothly to the target section
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close the mobile menu if a navigation link was clicked
            // We only call this on internal links to enhance accessibility/experience
            if (this.closest('.nav-links')) {
                 closeMenu();
            }
        });
    });

});