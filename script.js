  document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const message = this.message.value.trim();

    if (name.length < 2) {
      alert("Name must be at least 2 characters.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    if (message.length < 5) {
      alert("Message must be at least 5 characters.");
      return;
    }

    alert("Form submitted successfully!");
    this.submit();
  });