/* ─────────────────────────────────────────────────────────────────────────
   PORTFOLIO — MAIN JAVASCRIPT
   Arsal Ashif | MEP Engineer & BIM Specialist
   ───────────────────────────────────────────────────────────────────────── */

/* ── 0. PRELOADER ───────────────────────────────────────────────────────── */
const preloader = document.getElementById('preloader');
const preloaderProgress = document.getElementById('preloaderProgress');

if (preloader) {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 20) + 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (preloaderProgress) preloaderProgress.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 600);
      }, 350);
    } else {
      if (preloaderProgress) preloaderProgress.style.width = `${progress}%`;
    }
  }, 120);
}

/* ── 1. CURSOR GLOW ─────────────────────────────────────────────────────── */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX - 200}px`;
  cursorGlow.style.top = `${e.clientY - 200}px`;
});

/* ── 2. NAVBAR SCROLL BEHAVIOUR ─────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Sticky header glass effect
  navbar.classList.toggle('scrolled', scrollY > 60);

  // Back-to-top button visibility
  backToTop.classList.toggle('visible', scrollY > 400);

  // Active nav link
  updateActiveNav();
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

    if (navLink) {
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        navLink.classList.add('active');
      }
    }
  });
}

/* ── 3. MOBILE MENU ─────────────────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu(open) {
  hamburger.classList.toggle('active', open);
  mobileMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  toggleMenu(!mobileMenu.classList.contains('open'));
});
mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

/* ── 4. SMOOTH SCROLL ───────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── 5. TYPEWRITER EFFECT ───────────────────────────────────────────────── */
const typewriterEl = document.getElementById('typewriter');
const phrases = [
  'HVAC system design.',
  'BIM coordination.',
  'Revit MEP modelling.',
  'duct sizing & layouts.',
  'MEP engineering.',
  'cooling load analysis.',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 120;

function typeWrite() {
  const currentPhrase = phrases[phraseIndex];

  if (!isDeleting) {
    typewriterEl.textContent = currentPhrase.slice(0, ++charIndex);
    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      typeDelay = 2200;
    } else {
      typeDelay = 90;
    }
  } else {
    typewriterEl.textContent = currentPhrase.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeDelay = 400;
    } else {
      typeDelay = 50;
    }
  }
  setTimeout(typeWrite, typeDelay);
}
setTimeout(typeWrite, 800);

/* ── 6. SCROLL REVEAL ───────────────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')]
          .filter(el => !el.classList.contains('visible'));
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 0.08}s`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ── 7. SKILLS DATA & RENDERING ─────────────────────────────────────────── */
const skillsData = {
  bim: [
    { icon: '🏗️', name: 'Revit MEP', level: 85 },
    { icon: '📐', name: 'AutoCAD', level: 90 },
    { icon: '🔍', name: 'Navisworks', level: 80 },
    { icon: '🧊', name: 'BIM Coordination', level: 78 },
    { icon: '📦', name: 'Clash Detection', level: 75 },
    { icon: '🗂️', name: 'LOD Modelling', level: 72 },
    { icon: '📋', name: 'As-Built Drawings', level: 82 },
    { icon: '🔗', name: 'IFC Workflows', level: 68 },
  ],
  hvac: [
    { icon: '❄️', name: 'HVAC Design', level: 88 },
    { icon: '💨', name: 'DuctSizer', level: 85 },
    { icon: '📊', name: 'HAP Software', level: 82 },
    { icon: '🌡️', name: 'Cooling Load Calc', level: 85 },
    { icon: '🔄', name: 'Duct Sizing', level: 88 },
    { icon: '🏢', name: 'MEP Coordination', level: 80 },
    { icon: '⚙️', name: 'AHU Sizing', level: 78 },
    { icon: '📉', name: 'Energy Analysis', level: 72 },
  ],
  core: [
    { icon: '🔧', name: 'Thermodynamics', level: 85 },
    { icon: '💧', name: 'Fluid Mechanics', level: 82 },
    { icon: '📏', name: 'Mech. Drawings', level: 90 },
    { icon: '🧮', name: 'ASHRAE Standards', level: 75 },
    { icon: '📐', name: 'Mech. Design', level: 80 },
    { icon: '🌍', name: 'Sustainable Design', level: 70 },
    { icon: '📝', name: 'Tech. Reporting', level: 85 },
    { icon: '🤝', name: 'Team Coordination', level: 88 },
  ],
};

const skillsGrid = document.getElementById('skillsGrid');
const skillTabs = document.querySelectorAll('.skill-tab');

function renderSkills(category) {
  skillsGrid.innerHTML = '';
  skillsData[category].forEach((skill, i) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.style.animationDelay = `${i * 0.06}s`;
    card.innerHTML = `
      <span class="skill-icon">${skill.icon}</span>
      <p class="skill-name">${skill.name}</p>
      <div class="skill-bar-wrap">
        <div class="skill-bar" data-level="${skill.level}"></div>
      </div>
    `;
    skillsGrid.appendChild(card);
  });

  // Animate bars after render
  requestAnimationFrame(() => {
    document.querySelectorAll('.skill-bar').forEach(bar => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  });
}

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    skillTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderSkills(tab.dataset.tab);
  });
});

// Initial render
renderSkills('bim');

/* ── 8. CONTACT FORM ────────────────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitBtnTxt = document.getElementById('submitBtnText');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmailInput').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || !email || !subject || !message) {
    shakeFocus(contactForm);
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    shakeFocus(document.getElementById('contactEmailInput'));
    return;
  }

  submitBtn.disabled = true;
  submitBtnTxt.textContent = 'Sending...';

  try {
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('subject', subject);
    formData.append('message', message);
    formData.append('_subject', `New Portfolio Message: ${subject}`);
    formData.append('_captcha', 'false');

    const response = await fetch('https://formsubmit.co/ajax/el/danoku', {
      method: 'POST',
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    });

    const data = await response.json();

    if (response.ok || data.success === 'true' || data.success === true) {
      submitBtnTxt.textContent = '✅ Sent!';
      formSuccess.textContent = "✅ Thank you! Your message has been sent to Arsal's inbox.";
      formSuccess.classList.add('show');
      contactForm.reset();
    } else {
      // If AJAX returns error or block, submit form directly
      contactForm.submit();
    }
  } catch (error) {
    console.warn('Fetch fallback triggered for local file testing:', error);
    // Programmatically submit the form so browser handles it natively without CORS restriction
    contactForm.submit();
  }

  setTimeout(() => {
    submitBtnTxt.textContent = 'Send Message';
    submitBtn.disabled = false;
    formSuccess.classList.remove('show');
  }, 6000);
});

function shakeFocus(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.4s ease';
  el.focus?.();
}

const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60%  { transform: translateX(-6px); }
  40%, 80%  { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);

/* ── 9. FOOTER YEAR ─────────────────────────────────────────────────────── */
document.getElementById('currentYear').textContent = new Date().getFullYear();

/* ── 10. SKILL BARS ON SCROLL ───────────────────────────────────────────── */
const skillsSection = document.getElementById('skills');
const skillsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.skill-bar').forEach(bar => {
        bar.style.width = `${bar.dataset.level}%`;
      });
    }
  },
  { threshold: 0.2 }
);
skillsObserver.observe(skillsSection);

/* ── 11. PROJECT TAG FILTERING ───────────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.project-filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const clickableTags = document.querySelectorAll('.clickable-tag');

function filterProjects(filterTag) {
  const targetTag = filterTag.toLowerCase();

  // Update filter button active states
  filterBtns.forEach(btn => {
    const btnFilter = (btn.dataset.filter || '').toLowerCase();
    btn.classList.toggle('active', btnFilter === targetTag);
  });

  // Filter project cards
  projectCards.forEach(card => {
    const cardTags = (card.dataset.tags || '').toLowerCase();
    if (targetTag === 'all' || cardTags.includes(targetTag)) {
      card.classList.remove('filtered-out');
      card.classList.add('filtered-in');
    } else {
      card.classList.add('filtered-out');
      card.classList.remove('filtered-in');
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterProjects(btn.dataset.filter);
  });
});

clickableTags.forEach(tagEl => {
  tagEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const filter = tagEl.dataset.filter;
    if (filter) {
      filterProjects(filter);
    }
  });
});

