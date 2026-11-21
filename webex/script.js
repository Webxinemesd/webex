
document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu after clicking a link
  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navigation.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll(
    ".service-card, .about-content, .work-card, .process-card, .contact-form, .section-heading"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(function (element) {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // Automatically update copyright year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Contact form: prepare enquiry in WhatsApp
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message) {
      alert("Please complete all the fields.");
      return;
    }

    const whatsappMessage =
      "Hello WEBEX by em!\n\n" +
      "I would like to discuss a website project.\n\n" +
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Service: " + service + "\n" +
      "Project details: " + message;

    const whatsappURL =
      "https://wa.me/2348107066755?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });

  console.log("WEBEX by em website loaded successfully!");

});
