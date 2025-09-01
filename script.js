document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  if (name === "" || email === "" || message === "") {
    alert("All fields are required")
    return
  }

  if (!email.includes("@")) {
    alert("Enter a valid email")
    return
  }

  alert("Form submitted!")
})
