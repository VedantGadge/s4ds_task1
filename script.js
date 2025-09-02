document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("input[name='name']").value.trim();
  const email = document.querySelector("input[name='email']").value.trim();
  const message = document.querySelector("textarea[name='message']").value.trim();

  if (!name) {
    alert("Please enter your name.");
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter valid email address.");
    return;
  }
  if (!message) {
    alert("Please enter your message");
    return;
  }
  alert("Form submitted successfully!");
});
