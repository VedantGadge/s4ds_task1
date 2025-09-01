const nameInput = document.getElementById("name");
const form = document.getElementById("contactForm");
const emailInput = document.getElementById("email");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (nameInput.value)
    if (nameInput.value == "" || emailInput.value == "") {
      alert("Please enter a name and email id");
      return;
    }

  form.submit();
});
