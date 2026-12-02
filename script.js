// North Star Bakery - Touchstone 4
const bakeryItems = ["Signature Loaf", "Croissant", "Chocolate Cake"];

function showFavorite(message) {
  document.getElementById("favorite-message").textContent = message;
}

function setupFavorites() {
  const select = document.getElementById("favorite-item");
  if (!select) return;

  bakeryItems.forEach(function (item) {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });

  const saved = localStorage.getItem("bakeryFavorite");
  if (bakeryItems.includes(saved)) {
    select.value = saved;
    showFavorite("Your saved favorite: " + saved);
  }

  document.getElementById("save-favorite").addEventListener("click", function () {
    if (!select.value) {
      showFavorite("Please choose an item first.");
      return;
    }
    localStorage.setItem("bakeryFavorite", select.value);
    showFavorite("Your favorite is saved: " + select.value);
  });
}

function validateContactForm(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const message = document.getElementById("form-message");

  nameError.textContent = name ? "" : "Please enter your name.";
  emailError.textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? "" : "Please enter a valid email address.";
  message.textContent = "";

  if (nameError.textContent || emailError.textContent) return;
  if (!document.getElementById("contact-form").checkValidity()) {
    message.textContent = "Please complete the required fields.";
    return;
  }
  message.textContent = "Form checked successfully. This demo does not send messages.";
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", validateContactForm);
}

setupFavorites();
setupContactForm();
