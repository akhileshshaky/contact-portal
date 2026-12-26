
// =========================================
// MAINCRAFTS TECHNOLOGY
// Frontend JavaScript
// =========================================


// 1. Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// 2. Automatic Footer Year

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 3. Contact Form Handling

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const formData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            message: document.getElementById("message").value.trim()
        };

        if (!formData.name || !formData.email || !formData.message) {

            formStatus.textContent = "Please complete all fields.";
            return;

        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        try {

            const response = await fetch("/api/contact", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)

            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to submit your message."
                );
            }

            formStatus.textContent =
                result.message || "Message submitted successfully!";

            formStatus.style.color = "#54e5a1";

            contactForm.reset();

        } catch (error) {

            formStatus.textContent =
                error.message || "Something went wrong. Please try again.";

            formStatus.style.color = "#ff7777";

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message <span>↗</span>';

        }

    });

}
