const CONTACT = {
  email: "hello@restroos.app",
  // Add a number like "9198XXXXXXXX" to enable WhatsApp CTAs.
  whatsapp: "",
};

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Mobile Nav Toggle
const navToggle = document.querySelector("[data-nav-toggle]");
if (navToggle) {
  navToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Header Scroll Border
const headerWrap = document.querySelector(".site-header-wrapper");
if (headerWrap) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      headerWrap.classList.add("scrolled");
    } else {
      headerWrap.classList.remove("scrolled");
    }
  }, { passive: true });
}

// Scroll Reveal Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add reveal classes dynamically to elements
document.addEventListener("DOMContentLoaded", () => {
  // Elements to animate
  const selectorsToAnimate = [
    '.picker-card', 
    '.feature', 
    '.workflow-list li',
    '.showcase-row',
    '.price-card',
    '.proof-grid p',
    '.audience-grid article'
  ];

  selectorsToAnimate.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, index) => {
      el.classList.add('reveal');
      
      // Add staggered delay based on index for grid items
      if (selector === '.picker-card' || selector === '.feature' || selector === '.price-card' || selector === '.proof-grid p' || selector === '.audience-grid article') {
        const delayClass = `reveal-delay-${(index % 3) + 1}`;
        el.classList.add(delayClass);
      }
      
      observer.observe(el);
    });
  });

  // Also animate main headers
  const headers = document.querySelectorAll('.section-intro, .page-hero-grid > div:first-child');
  headers.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});

document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  if (!CONTACT.whatsapp) {
    el.hidden = true;
    return;
  }
  const text = el.getAttribute("data-whatsapp") || "Hi, I would like a RestroOS demo.";
  el.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
});

const form = document.querySelector("[data-demo-form]");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const city = String(data.get("city") || "").trim();
    const type = String(data.get("type") || "").trim();
    const message = String(data.get("message") || "").trim();

    const lines = [
      `Name: ${name}`,
      `WhatsApp / phone: ${phone}`,
      `City: ${city}`,
      `Business type: ${type}`,
      "",
      message || "I would like to book a demo.",
    ];

    const subject = `Demo request — ${type || "RestroOS"}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

    const status = form.querySelector(".form-status");
    if (status) {
      status.textContent = "Your email app should open with the details filled in. If it does not, write to hello@restroos.app.";
      status.classList.add("is-visible");
    }
  });
}
