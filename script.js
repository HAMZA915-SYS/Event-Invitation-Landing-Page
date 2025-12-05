// --- UTILITIES ---
const $ = (selector) => document.querySelector(selector);

// --- RSVP FORM HANDLING ---
const form = $("#rsvp-form");
const alertBox = $("#rsvp-alert");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const successMessage =
    "Ticket secured! Get ready for the biggest night of 2026! 🤘";
  alertBox.textContent = successMessage;

  // Show Alert
  alertBox.classList.add("show");

  // Hide Alert after 4 seconds
  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 4000);

  form.reset();
});

// --- SCROLL REVEAL ---
const reveals = document.querySelectorAll(".scroll-animate");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const revealPoint = 150;

  reveals.forEach((el) => {
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - revealPoint) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
revealOnScroll(); // Initial check

/* -------- COUNTDOWN TIMER -------- */
const eventDate = new Date("January 01, 2026 12:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = eventDate - now;

  document.getElementById("days").textContent = Math.floor(
    diff / (1000 * 60 * 60 * 24)
  );
  document.getElementById("hours").textContent = Math.floor(
    (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  document.getElementById("minutes").textContent = Math.floor(
    (diff % (1000 * 60 * 60)) / (1000 * 60)
  );
  document.getElementById("seconds").textContent = Math.floor(
    (diff % (1000 * 60)) / 1000
  );
}, 1000);
