
document.addEventListener("DOMContentLoaded", () => {
  console.log("MY WEBSITE loaded successfully!");

  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", () => {
      console.log("Menu:", link.textContent);
    });
  });
});
