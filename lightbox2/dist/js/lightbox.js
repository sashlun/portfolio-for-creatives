const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// Open lightbox when clicking any trigger image
document.querySelectorAll(".lightbox-trigger").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
  });
});

// Exit lightbox when clicking anywhere on the overlay or image
lightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

// Optional: Also allow exiting with the Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    lightbox.classList.remove("active");
  }
});
