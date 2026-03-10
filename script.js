const yearEl = document.getElementById('year');
const form = document.getElementById('joinForm');
const messageEl = document.getElementById('formMessage');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const navLinks = document.querySelectorAll('.nav-link');

yearEl.textContent = new Date().getFullYear();

menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');
    sidebar.classList.remove('open');
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nick = document.getElementById('nick').value.trim();
  const interest = document.getElementById('interest').value;

  if (!nick || !interest) {
    messageEl.textContent = 'Vyplň prosím všechna pole.';
    return;
  }

  messageEl.textContent = `Díky ${nick}! Připraveno pro sekci: ${interest}.`;
  form.reset();
});

// Animated counter
function animateCounters() {
  const counters = document.querySelectorAll('.counter-number');
  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target).toLocaleString('cs-CZ');
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString('cs-CZ') + '+';
      }
    }

    requestAnimationFrame(update);
  });
}

// Run counters when section is visible
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        counterObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);

const counterSection = document.getElementById('counter');
if (counterSection) {
  counterObserver.observe(counterSection);
}
