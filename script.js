
// FIX : Form Validation
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault(); 
  
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const message = e.target.message.value.trim();

  if (!name || !email || !message) {
    alert("All fields are required!");
    return;
  }

 
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Enter a valid email address!");
    return;
  }

  alert("Form submitted successfully!");
  e.target.reset();
});
