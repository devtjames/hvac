const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.classList.remove("is-active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-quote-form]").forEach((form) => {
  const steps = [...form.querySelectorAll(".step")];
  const showStep = (index) => {
    steps.forEach((step, stepIndex) => step.classList.toggle("is-active", stepIndex === index));
  };

  form.querySelector("[data-next-step]")?.addEventListener("click", () => showStep(1));
  form.querySelector("[data-prev-step]")?.addEventListener("click", () => showStep(0));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.innerHTML = '<p class="form-kicker">Request received</p><h2>We will call you shortly.</h2><p class="form-note">This template is ready to connect to your CRM, call tracking, or email automation platform.</p>';
  });
});

const reviews = [
  {
    quote: "Apex arrived in under two hours, explained the issue clearly, and had our AC cooling again before dinner.",
    name: "Marisa L., Austin"
  },
  {
    quote: "The installation crew was careful, quiet, and spotless. The new system is dramatically more comfortable.",
    name: "Daniel R., Cedar Park"
  },
  {
    quote: "Their membership plan caught a failing capacitor before peak summer. That kind of service earns trust.",
    name: "Priya S., Round Rock"
  }
];

const carousel = document.querySelector("[data-review-carousel]");
if (carousel) {
  const card = carousel.querySelector("[data-review-card]");
  let active = 0;
  const renderReview = () => {
    card.innerHTML = `<p class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</p><blockquote>&ldquo;${reviews[active].quote}&rdquo;</blockquote><cite>${reviews[active].name}</cite>`;
  };
  carousel.querySelector("[data-review-prev]")?.addEventListener("click", () => {
    active = (active - 1 + reviews.length) % reviews.length;
    renderReview();
  });
  carousel.querySelector("[data-review-next]")?.addEventListener("click", () => {
    active = (active + 1) % reviews.length;
    renderReview();
  });
}

const chatWidget = document.querySelector("[data-chat-widget]");
document.querySelector("[data-chat-toggle]")?.addEventListener("click", () => {
  chatWidget?.classList.add("is-open");
  chatWidget?.setAttribute("aria-hidden", "false");
});
document.querySelector("[data-chat-close]")?.addEventListener("click", () => {
  chatWidget?.classList.remove("is-open");
  chatWidget?.setAttribute("aria-hidden", "true");
});

const exitModal = document.querySelector("[data-exit-modal]");
let exitShown = sessionStorage.getItem("apexExitShown") === "true";
document.addEventListener("mouseout", (event) => {
  if (!exitShown && event.clientY <= 0 && window.innerWidth > 760) {
    exitShown = true;
    sessionStorage.setItem("apexExitShown", "true");
    exitModal?.classList.add("is-open");
    exitModal?.setAttribute("aria-hidden", "false");
  }
});
document.querySelector("[data-exit-close]")?.addEventListener("click", () => {
  exitModal?.classList.remove("is-open");
  exitModal?.setAttribute("aria-hidden", "true");
});

const revealTargets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}
