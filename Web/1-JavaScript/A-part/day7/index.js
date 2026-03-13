 
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form");

  form.addEventListener("submit", function (event) {
    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Get error divs
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let hasError = false;

    // Name check
    if (name === "") {
      nameError.innerText = "Name is required.";
      hasError = true;
    }

    // Email check with regex
    if (!emailRegex.test(email)) {
      emailError.innerText = "Please enter a valid email address.";
      hasError = true;
    }

    // Message check
    if (message === "") {
      messageError.textContent = "Message cannot be empty.";
      hasError = true;
    }

    // Prevent form submission if there are errors
    if (hasError) {
      event.preventDefault();
    }
  });
}); 
