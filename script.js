// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

// Research Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const researchCards = document.querySelectorAll('.research-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    researchCards.forEach((card) => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Acoustic Waveform Visualization
const canvas = document.getElementById('waveCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let phase = 0;

  function drawWave() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Primary & harmonic acoustic waves
    const waves = [
      { amp: 44, freq: 0.018, speed: 0.04, color: '#38bdf8', width: 2.2 },
      { amp: 24, freq: 0.036, speed: -0.03, color: '#34d399', width: 1.5 },
      { amp: 14, freq: 0.06, speed: 0.06, color: 'rgba(129, 140, 248, 0.75)', width: 1.2 }
    ];

    waves.forEach((wave) => {
      ctx.beginPath();
      ctx.strokeStyle = wave.color;
      ctx.lineWidth = wave.width;

      for (let x = 0; x <= w; x += 2) {
        const envelope = Math.sin((x / w) * Math.PI);
        const y = h / 2 + Math.sin(x * wave.freq + phase * wave.speed * 25) * wave.amp * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    phase += 0.03;
    requestAnimationFrame(drawWave);
  }

  drawWave();
}

// Mailto Contact Form Handler (static-site friendly for GitHub Pages)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    const mailSubject = encodeURIComponent(`[IIT-Noise Inquiry] ${subject} — ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInquiry Type: ${subject}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:amohanty@mech.iitkgp.ac.in?subject=${mailSubject}&body=${mailBody}`;
  });
}