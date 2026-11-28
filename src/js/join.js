import { loadHeaderFooter } from "./utils.mjs";

loadHeaderFooter();

const registerForm = document.querySelector("#register-form");

registerForm.addEventListener("submit", function () {
  const firstName = document.querySelector("#first-name").value;
  const lastName = document.querySelector("#last-name").value;
  const email = document.querySelector("#email").value;

  const registration = {
    firstName: firstName,
    lastName: lastName,
    email: email
  };

  localStorage.setItem("registration", JSON.stringify(registration));
});