const likeToggles = document.querySelectorAll(".like-toggle");

likeToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const card = toggle.closest(".card");
    const icon = card.querySelector(".like-icon");
    const isLiked = !icon.classList.contains("is-liked");

    icon.classList.toggle("is-liked", isLiked);
    card.querySelectorAll(".like-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(isLiked));
    });
    card.querySelectorAll("[data-like-label]").forEach((label) => {
      label.textContent = isLiked ? "Unlike" : "Like";
    });
    card.querySelector(".heart-button").setAttribute(
      "aria-label",
      isLiked ? "Убрать отметку «Нравится»" : "Нравится",
    );
  });
});

const saveButton = document.querySelector("#save-memory");
const memoryDialog = document.querySelector("#memory-dialog");

saveButton.addEventListener("click", () => {
  memoryDialog.showModal();
});

memoryDialog.addEventListener("click", (event) => {
  if (event.target === memoryDialog) {
    memoryDialog.close();
  }
});
