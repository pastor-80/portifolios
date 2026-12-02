// Typing animation
const roles = ["IT Student", "Web Developer", "Java Programmer", "Network Enthusiast"];
const typingText = document.getElementById("typingText");
let roleIndex = 0, letterIndex = 0, deleting = false;
function typeRole() {
  if (!typingText) return;
  const word = roles[roleIndex];
  typingText.textContent = word.slice(0, letterIndex);
  if (!deleting && letterIndex < word.length) {
    letterIndex++;
    setTimeout(typeRole, 105);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeRole, 1100);
  } else if (letterIndex > 0) {
    letterIndex--;
    setTimeout(typeRole, 55);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 300);
  }
}
typeRole();

// Responsive navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: opens the visitor's email application; no server is used.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const recipient = "YOUR_EMAIL@example.com"; // Replace with your real email.
  if (recipient === "YOUR_EMAIL@example.com") {
    document.getElementById("formStatus").textContent =
      "Please edit script.js and replace YOUR_EMAIL@example.com with your real email address first.";
    return;
  }
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

// Local demo admin: stores only the intro text in this browser.
const defaultBio = "I enjoy learning about information technology, web development, Java programming and computer networking.";
const adminBio = document.getElementById("adminBio");
const savedBio = localStorage.getItem("victorPortfolioBio");
if (savedBio) adminBio.value = savedBio;
document.querySelector("#about .about-panel > p").textContent = adminBio.value;
document.getElementById("saveBio").addEventListener("click", () => {
  localStorage.setItem("victorPortfolioBio", adminBio.value);
  document.querySelector("#about .about-panel > p").textContent = adminBio.value;
  document.getElementById("adminStatus").textContent = "Saved on this browser.";
});
document.getElementById("resetBio").addEventListener("click", () => {
  adminBio.value = defaultBio;
  localStorage.removeItem("victorPortfolioBio");
  document.querySelector("#about .about-panel > p").textContent = defaultBio;
  document.getElementById("adminStatus").textContent = "Profile text reset.";
});
