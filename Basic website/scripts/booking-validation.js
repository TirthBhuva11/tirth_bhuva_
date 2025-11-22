// Simple client-side validation for the booking form
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("formSuccess");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop form submitting for now

    // Clear previous messages
    document.querySelectorAll(".error-message").forEach(msg => msg.textContent = "");
    success.textContent = "";

    let isValid = true;

    // Name
    const nameField = document.getElementById("fullName");
    if (nameField.value.trim().length < 2) {
      document.getElementById("nameError").textContent = "Please enter your full name.";
      isValid = false;
    }

    // Email
    const emailField = document.getElementById("email");
    const emailValue = emailField.value.trim();
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailPattern.test(emailValue)) {
      document.getElementById("emailError").textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Phone (basic check)
    const phoneField = document.getElementById("phone");
    if (phoneField.value.trim().length < 8) {
      document.getElementById("phoneError").textContent = "Please enter a valid phone number.";
      isValid = false;
    }

    // Service
    const serviceField = document.getElementById("service");
    if (serviceField.value === "") {
      document.getElementById("serviceError").textContent = "Please select a service.";
      isValid = false;
    }

    // Date
    const dateField = document.getElementById("preferredDate");
    if (dateField.value === "") {
      document.getElementById("dateError").textContent = "Please choose a preferred date.";
      isValid = false;
    }

    // Patient type (radio)
    const patientRadios = document.querySelectorAll("input[name='patientType']");
    const patientSelected = Array.from(patientRadios).some(r => r.checked);
    if (!patientSelected) {
      document.getElementById("patientError").textContent = "Please select new or existing patient.";
      isValid = false;
    }

    // Terms checkbox
    const terms = document.getElementById("terms");
    if (!terms.checked) {
      document.getElementById("termsError").textContent = "You must confirm your information is correct.";
      isValid = false;
    }

    if (isValid) {
      success.textContent = "Thank you! Your booking request has been submitted.";
      form.reset();
    }
  });
});
