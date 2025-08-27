
document.getElementById("contactForm").addEventListener("submit", (e) => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields!");
    return;
  }
  else if (!email.endsWith("@gmail.com")) {
    e.preventDefault(); 
    alert("Please enter a valid Gmail address ending with @gmail.com");
  }
  else{
    alert("Form submitted!");
  }
  
});

