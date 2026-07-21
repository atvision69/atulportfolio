// ============ SCROLL PROGRESS SCRUBBER ============
const scrubFill = document.getElementById('scrubFill');
const nav = document.querySelector('.nav');

function updateScrub(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrubFill.style.width = pct + '%';
  nav.classList.toggle('scrolled', scrollTop > 10);
}
window.addEventListener('scroll', updateScrub, { passive:true });
updateScrub();

// ============ CURSOR SPOTLIGHT ============
const spotlight = document.getElementById('spotlight');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    spotlight.style.left = e.clientX + 'px';
    spotlight.style.top = e.clientY + 'px';
  });
}

// ============ MOBILE MENU ============
const navBurger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
navBurger.addEventListener('click', () => {
  navBurger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navBurger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ============ PROJECT LIGHTBOX ============
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = src;
  lightboxImage.alt = alt || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.removeAttribute('src');
  lightboxImage.alt = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-thumb').forEach((thumb) => {
  const img = thumb.querySelector('img');
  if (!img) return;

  thumb.addEventListener('click', () => {
    openLightbox(img.currentSrc || img.src, img.alt);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

// ============ ROLE WORD ROTATION ============
const roles = [
  'Graphic Designer',
  'Motion Graphics Designer',
  'Video Editor',
  'UI/UX Enthusiast'
];
const roleWord = document.getElementById('roleWord');
let roleIndex = 0;

function cycleRole(){
  roleIndex = (roleIndex + 1) % roles.length;
  roleWord.style.opacity = '0';
  roleWord.style.transform = 'translateY(8px)';
  setTimeout(() => {
    roleWord.textContent = roles[roleIndex];
    roleWord.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    roleWord.style.opacity = '1';
    roleWord.style.transform = 'translateY(0)';
  }, 400);
}
setInterval(cycleRole, 2600);

// ============ HERO NAME TILT ============
const heroSection = document.querySelector('.hero');
const heroTitle = document.querySelector('.hero-title');

if (heroSection && heroTitle) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (!reducedMotion && !touchDevice) {
    heroSection.addEventListener('mousemove', (event) => {
      const rect = heroSection.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 3;
      const rotateX = ((centerY - y) / centerY) * 2;

      heroTitle.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      heroTitle.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }
}

// ============ SCROLL REVEAL ============
const revealTargets = document.querySelectorAll(
  '.section-title, .about-copy, .skill-card, .project-card, .work-item, .achieve-card, .edu-item, .contact-card, .eyebrow, .lang-item'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      if (entry.target.classList.contains('lang-item')) {
        const fill = entry.target.querySelector('.fill');
        if (fill) fill.classList.add('animate');
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// Stagger skill cards slightly
document.querySelectorAll('.skill-card').forEach((el, i) => {
  el.style.transitionDelay = (i % 5) * 0.06 + 's';
});

// ============ SMOOTH ANCHOR SCROLL OFFSET ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });
});
