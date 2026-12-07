const cursor = document.querySelector(".cursor");
const links = document.querySelectorAll("a");

window.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

links.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    cursor.classList.add("is-hovering");
  });

  link.addEventListener("mouseleave", () => {
    cursor.classList.remove("is-hovering");
  });
});
