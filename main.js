// =============================================
// PARTICLES CANVAS
// =============================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 18000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '139,92,246' : '6,182,212'
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();

      // Connect nearby particles
      particles.forEach(p2 => {
        const dx = p.x - p2.x, dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(139,92,246,${0.05 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });
  }

  function update() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
  }

  function loop() {
    update();
    drawParticles();
    animId = requestAnimationFrame(loop);
  }

  resize();
  createParticles();
  loop();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
})();

// =============================================
// TYPED TEXT EFFECT
// =============================================
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el) return;
  const phrases = [
    'AI Engineer',
    'Deep Learning Developer',
    'Graph Neural Network Expert',
    'Computer Vision Engineer',
    'Python Developer'
  ];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIdx];
    if (isDeleting) {
      el.textContent = currentPhrase.slice(0, charIdx--);
    } else {
      el.textContent = currentPhrase.slice(0, charIdx++);
    }

    let delay = isDeleting ? 50 : 100;
    if (!isDeleting && charIdx > currentPhrase.length) {
      delay = 2000;
      isDeleting = true;
      charIdx = currentPhrase.length;
    } else if (isDeleting && charIdx < 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      charIdx = 0;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 800);
})();

// =============================================
// NAVBAR SCROLL EFFECT
// =============================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

// =============================================
// ACTIVE NAV LINKS
// =============================================
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentId = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) currentId = section.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}

// =============================================
// HAMBURGER MENU
// =============================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// =============================================
// SCROLL REVEAL
// =============================================
function initReveal() {
  const targets = document.querySelectorAll(
    '.skill-category-card, .project-card, .timeline-card, .edu-card, .cert-card, .contact-card, .stat-card, .about-details-card, .contact-form'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}
initReveal();

// =============================================
// SKILL BARS ANIMATION
// =============================================
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-bar-fill');
      fills.forEach(fill => {
        const w = fill.getAttribute('data-width');
        setTimeout(() => {
          fill.style.width = w + '%';
        }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category-card').forEach(card => {
  barObserver.observe(card);
});

// =============================================
// CONTACT FORM — Formspree integration
// =============================================
async function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const btn  = document.getElementById('send-message-btn');
  const successEl = document.getElementById('form-success');
  const errorEl   = document.getElementById('form-error');

  // Grab values
  const name    = document.getElementById('sender-name').value.trim();
  const email   = document.getElementById('sender-email').value.trim();
  const subject = document.getElementById('message-subject').value.trim();
  const message = document.getElementById('message-body').value.trim();

  // Button loading state
  btn.disabled = true;
  btn.textContent = 'Sending… ⏳';

  try {
    const res = await fetch('https://formspree.io/f/xdkopqge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, email, subject, message,
        _replyto: email,
        _subject: `Portfolio Contact: ${subject} — from ${name}`
      })
    });

    if (res.ok) {
      successEl.style.display = 'flex';
      if (errorEl) errorEl.style.display = 'none';
      form.reset();
      setTimeout(() => { successEl.style.display = 'none'; }, 6000);
    } else {
      const data = await res.json();
      throw new Error(data?.errors?.[0]?.message || 'Submission failed');
    }
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = '❌ Something went wrong. Please try again or email directly.';
      errorEl.style.display = 'flex';
      setTimeout(() => { errorEl.style.display = 'none'; }, 6000);
    }
    console.error('Form error:', err);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message 🚀';
  }
}

// =============================================
// SMOOTH HOVER TILT EFFECT ON PROJECT CARDS
// =============================================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

// =============================================
// COUNTER ANIMATION FOR STATS
// =============================================
function animateCounter(el, target, suffix = '') {
  let count = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = Math.floor(count) + suffix;
    if (count >= target) clearInterval(interval);
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numbers = entry.target.querySelectorAll('.stat-number');
      numbers.forEach(num => {
        const text = num.textContent;
        const val = parseInt(text);
        const suffix = text.replace(/\d/g, '');
        animateCounter(num, val, suffix);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) statsObserver.observe(aboutStats);

// =============================================
// CURSOR GLOW EFFECT
// =============================================
(function() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

console.log('%c Portfolio of Kodali Nikesh Varma', 'background: #8b5cf6; color: white; padding: 8px 20px; border-radius: 8px; font-size: 14px; font-weight: bold;');
console.log('%c AI Engineer | Deep Learning | GNN | Computer Vision', 'color: #06b6d4; font-size: 12px;');
