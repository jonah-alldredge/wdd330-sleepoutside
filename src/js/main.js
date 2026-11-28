import { loadHeaderFooter } from "./utils.mjs";


loadHeaderFooter();

const welcomeModal = document.querySelector("#welcome-modal");
const closeButton = document.querySelector("#welcome-close");
const laterButton = document.querySelector("#welcome-later");

// Check if this visitor has been here before
const hasVisited = localStorage.getItem("visited");

if (hasVisited === null) {
  welcomeModal.showModal();
  // Remember the visit so the modal only shows the first time
  localStorage.setItem("visited", "yes");
}

closeButton.addEventListener("click", function () {
  welcomeModal.close();
});

laterButton.addEventListener("click", function () {
  welcomeModal.close();
});