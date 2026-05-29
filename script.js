// ===== NAVBAR: sticky shadow + active link =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNav() {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 10);
  let current = '';
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
  document.getElementById('scrollTop').classList.toggle('show', scrollY > 400);
}
window.addEventListener('scroll', updateNav, { passive: true });

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navLinks.forEach(link => link.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navMenu.classList.remove('open');
}));

// ===== SCROLL TO TOP =====
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== TYPEWRITER EFFECT (hero title) =====
const titles = ['Frontend Developer', 'React Developer', 'Python Enthusiast', 'UI/UX Thinker'];
let titleIndex = 0, charIndex = 0, isDeleting = false;
const titleEl = document.querySelector('.hero-title');

function typeWriter() {
  if (!titleEl) return;
  const current = titles[titleIndex];
  titleEl.textContent = isDeleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  if (!isDeleting && charIndex === current.length + 1) {
    setTimeout(() => { isDeleting = true; typeWriter(); }, 1800);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
  }
  setTimeout(typeWriter, isDeleting ? 60 : 100);
}
setTimeout(typeWriter, 1000);

// ===== HERO TEXT ENTRANCE =====
window.addEventListener('load', () => {
  const heroEls = [
    '.hero-greeting', '.hero-name', '.hero-title',
    '.hero-intro', '.hero-buttons', '.hero-image-wrapper'
  ];
  heroEls.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = sel === '.hero-image-wrapper' ? 'scale(0.85)' : 'translateY(28px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = sel === '.hero-image-wrapper' ? 'scale(1)' : 'translateY(0)';
    }, 100);
  });
});

// ===== STAGGERED SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const revealSelectors = [
  '.about-text', '.about-card',
  '.skill-card', '.project-item',
  '.cert-card', '.contact-card',
  '.contact-form', '.section-title'
];

document.querySelectorAll(revealSelectors.join(',')).forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 5) * 0.08}s`;
  revealObserver.observe(el);
});

// ===== SKILL BAR ANIMATION =====
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, i * 120);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ===== SKILL CARD 3D TILT =====
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

// ===== PROJECT CARD TILT =====
document.querySelectorAll('.project-item').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

// ===== CONTACT CARD ENTRANCE STAGGER =====
const contactObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.contact-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 100);
      });
      contactObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
const contactSection = document.getElementById('contact');
if (contactSection) contactObserver.observe(contactSection);

// ===== SECTION TITLE UNDERLINE ANIMATION =====
const titleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('title-animate');
      titleObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.section-title').forEach(t => titleObserver.observe(t));

// ===== CURSOR GLOW (desktop only) =====
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ===== FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== CONTACT UNDERLINE TRIGGER =====
const underlineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible-line');
      underlineObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const underline = document.querySelector('.contact-underline');
if (underline) underlineObserver.observe(underline);

// ===== FOOTER BRAND REVEAL =====
const footerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      footerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const footerBrand = document.querySelector('.footer-brand');
if (footerBrand) footerObserver.observe(footerBrand);

// ===== SKILL PERCENT COUNT-UP =====
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-card').forEach(card => {
        const percentEl = card.querySelector('.skill-percent');
        const target = parseInt(card.querySelector('.skill-fill').dataset.width);
        let count = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
          count = Math.min(count + step, target);
          percentEl.textContent = count + '%';
          if (count >= target) clearInterval(interval);
        }, 30);
      });
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
if (skillsSection) countObserver.observe(skillsSection);

// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.4s ease';
  });
});

// ===== ABOUT CARD STAGGER =====
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.about-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 150);
      });
      aboutObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
const aboutSection = document.getElementById('about');
if (aboutSection) aboutObserver.observe(aboutSection);

// ===== SECTION TITLE STAGGER WORDS =====
document.querySelectorAll('.section-title').forEach(title => {
  const html = title.innerHTML;
  title.innerHTML = html.replace(/(\S+)/g, '<span class="word-wrap">$1</span>');
});

// ===== CURSOR GLOW COLOR SHIFT ON SECTIONS =====
const glowEl = document.querySelector('.cursor-glow');
if (glowEl) {
  const darkSections = ['#hero', '#skills', '#certifications'];
  window.addEventListener('scroll', () => {
    let onDark = false;
    darkSections.forEach(id => {
      const sec = document.querySelector(id);
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) onDark = true;
    });
    glowEl.style.background = onDark
      ? 'radial-gradient(circle, rgba(245,239,230,0.07) 0%, transparent 70%)'
      : 'radial-gradient(circle, rgba(201,168,124,0.09) 0%, transparent 70%)';
  }, { passive: true });
}
