// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Modal
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

function openModal(title, desc) {
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

// Form Validation
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    msg.style.color = "red";
    msg.textContent = "Please fill all fields.";
    return;
  }

  if (!email.includes("@")) {
    msg.style.color = "red";
    msg.textContent = "Enter a valid email.";
    return;
  }

  msg.style.color = "green";
  msg.textContent = "Message sent successfully!";
  form.reset();
};
