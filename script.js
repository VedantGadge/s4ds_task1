
document.getElementById("contactForm").addEventListener("submit", (e) => {
    
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if(name.trim() === "" || email.trim() === "" || message.trim() === "") {
    alert("Please fill in all fields.");
    e.preventDefault();
    return;
  }
  alert("Form submitted!");
});

