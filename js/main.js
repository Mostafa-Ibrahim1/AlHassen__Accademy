/* ===== Typing Effect (Hero Only) ===== */
const text = "AL HASSAN ACADEMY";
const textEl = document.getElementById("animated-text");

let index = 0;
let typingInterval;
let restartTimeout;

function startTyping() {
  textEl.textContent = "";
  index = 0;

  typingInterval = setInterval(() => {
    if (index < text.length) {
      textEl.textContent += text[index];
      index++;
    } else {
      clearInterval(typingInterval);
      restartTimeout = setTimeout(startTyping, 4000);
    }
  }, 120);
}

/* Hero Observer */
const hero = document.querySelector(".hero");

const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startTyping();
    } else {
      clearInterval(typingInterval);
      clearTimeout(restartTimeout);
      textEl.textContent = "";
    }
  });
},{ threshold: 0.6 });

heroObserver.observe(hero);

/* ===== Goals Scroll Animation ===== */
const goals = document.querySelectorAll(".reveal");

const goalsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });
},{ threshold: 0.3 });

goals.forEach(goal => goalsObserver.observe(goal));


