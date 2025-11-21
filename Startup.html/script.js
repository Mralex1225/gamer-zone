// BUTTON POPUP
const btn = document.querySelector(".btn");
const popup = document.createElement("div");
popup.classList.add("popup");
popup.innerText = "Welcome to Gamer Zone!";
document.body.appendChild(popup);

btn.addEventListener("click", () => {
  popup.style.opacity = 1;
  setTimeout(() => {
    popup.style.opacity = 0;
  }, 2500);
});

// HERO TEXT ANIMATION
window.addEventListener('load', () => {
  document.querySelector('.hero').classList.add('animate');
});

// GAME CARD SCROLL REVEAL
const gameCards = document.querySelectorAll('.game-card');

function revealCards() {
  const triggerBottom = window.innerHeight / 1.2;
  gameCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if(cardTop < triggerBottom) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealCards);
revealCards(); // trigger on load

// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// GAME CARD CLICK ANIMATION
document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => {
    card.style.transform = "scale(0.95)";
    setTimeout(() => card.style.transform = "translateY(0)", 150);
  });
});
