const demoLoginForm = document.querySelector("#demo-login-form");
const demoMessage = document.querySelector("#demo-message");

demoLoginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  demoLoginForm.reset();

  demoMessage.textContent =
    "Demo page only. No username or password was submitted or stored.";
});