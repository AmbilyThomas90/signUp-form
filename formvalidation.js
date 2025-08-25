document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const fullname = document.getElementById("fullname");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const terms = document.getElementById("terms");

  const fullnameError = document.getElementById("fullnameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");
  const termsError = document.getElementById("termsError");

  // Real-time validation
  fullname.addEventListener("input", () => {
    fullnameError.textContent = fullname.value.trim() === "" ? "Full Name is required" : "";
  });

  email.addEventListener("input", () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    emailError.textContent = emailPattern.test(email.value) ? "" : "Enter a valid email";
  });

  password.addEventListener("input", () => {
    passwordError.textContent = password.value.length < 6 ? "Password must be at least 6 characters" : "";
  });

  confirmPassword.addEventListener("input", () => {
    confirmPasswordError.textContent =
      password.value !== confirmPassword.value ? "Passwords do not match" : "";
  });

  // Form submit validation
  form.addEventListener("submit", (e) => {
    let valid = true;

    if (fullname.value.trim() === "") {
      fullnameError.textContent = "Full Name is required";
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
      emailError.textContent = "Enter a valid email";
      valid = false;
    }

    if (password.value.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters";
      valid = false;
    }

    if (password.value !== confirmPassword.value) {
      confirmPasswordError.textContent = "Passwords do not match";
      valid = false;
    }

    if (!terms.checked) {
      termsError.textContent = "You must agree to the terms";
      valid = false;
    } else {
      termsError.textContent = "";
    }

    if (!valid) {
      e.preventDefault(); // prevent submission
    }
  });
});
