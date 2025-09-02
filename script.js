document.getElementById("contactForm").addEventListener("submit", (e) => {
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();

  if (!name || !email || !message) {
    e.preventDefault();
    alert("All fields are required!");
    return;
  }

  // Basic email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    e.preventDefault();
    alert("Please enter a valid email address.");
    return;
  }

  alert("Form submitted successfully!");
});
