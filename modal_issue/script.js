const openBtn = document.getElementById("open-modal");
const closeBtn = document.getElementById("close-modal");
const overlay = document.getElementById("modal-overlay");

openBtn.addEventListener("click", function () {
  overlay.classList.add("open");
});

closeBtn.addEventListener("click", function () {
  overlay.classList.remove("open");
});
