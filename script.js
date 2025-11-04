// Add a small scroll animation for cards
document.addEventListener("scroll", () => {
  document.querySelectorAll(".service-card").forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add("visible");
    }
  });
});


