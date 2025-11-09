window.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector("h1");
  title.style.opacity = "0";
  title.style.transition = "opacity 1s ease";
  setTimeout(() => (title.style.opacity = "1"), 300);
});
