const buttons = document.querySelectorAll(".demo-btn");

buttons.forEach((button) => {
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {
    const active = button.classList.toggle("is-active");
    button.setAttribute("aria-pressed", String(active));
  });

  button.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      button.classList.remove("is-active");
      button.setAttribute("aria-pressed", "false");
    }
  });
});
