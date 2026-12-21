
// NOVA STUDIO - WHATSAPP CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    const whatsappNumber = "919629789584";

    const whatsappMessage =
`Hello Nova Studio!

New Project Enquiry

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

Thank you!`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

   window.location.href = whatsappURL;

});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

}

// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function() {
        faqItems.forEach(function(otherItem) {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });

        item.classList.toggle("active");
    });
});
