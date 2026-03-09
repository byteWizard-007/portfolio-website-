/* =============================================
   PORTFOLIO JAVASCRIPT – FULL STACK DEVELOPER
   ============================================= */

/* ── EmailJS Initialization ──
   Replace 'YOUR_PUBLIC_KEY' with your EmailJS public key
   Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' accordingly */
emailjs.init('YOUR_PUBLIC_KEY');

const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

/* ═══════════════════════════════════════
   PARTICLES.JS CONFIGURATION
═══════════════════════════════════════ */
function initParticles(isLight) {
    particlesJS('particles-js', {
        particles: {
            number: { value: 60, density: { enable: true, value_area: 900 } },
            color: { value: isLight ? '#6c63ff' : '#8b85ff' },
            shape: { type: 'circle' },
            opacity: { value: isLight ? 0.25 : 0.18, random: true, anim: { enable: true, speed: 0.6, opacity_min: 0.05, sync: false } },
            size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.5, sync: false } },
            line_linked: {
                enable: true,
                distance: 150,
                color: isLight ? '#6c63ff' : '#6c63ff',
                opacity: isLight ? 0.15 : 0.08,
                width: 1
            },
            move: {
                enable: true, speed: 1.2, direction: 'none',
                random: true, straight: false, out_mode: 'out', bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
            modes: { grab: { distance: 140, line_linked: { opacity: 0.5 } }, push: { particles_nb: 3 } }
        },
        retina_detect: true
    });
}

/* ═══════════════════════════════════════
   AOS INIT
═══════════════════════════════════════ */
AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
    mirror: false
});

/* ═══════════════════════════════════════
   TYPED.JS
═══════════════════════════════════════ */
const typedInstance = new Typed('#typed-text', {
    strings: [
        "Hi, I'm <span class=\"gradient-type\">SIVA GANESH P</span>",
        "Full Stack Developer",
        "I Build Modern Web Apps",
        "Open to Work 🚀"
    ],
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 2000,
    loop: true,
    contentType: 'html',
    showCursor: true,
    cursorChar: '|'
});

/* ═══════════════════════════════════════
   GSAP ANIMATIONS
═══════════════════════════════════════ */
gsap.registerPlugin(ScrollTrigger);

// Hero entrance animation
window.addEventListener('load', () => {
    const heroTL = gsap.timeline({ delay: 0.2 });
    heroTL
        .from('.hero-greeting', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' })
        .from('.hero-title', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.hero-buttons', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .from('.hero-socials', { opacity: 0, y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.3')
        .from('.hero-image-wrapper', { opacity: 0, scale: 0.85, duration: 0.9, ease: 'back.out(1.4)' }, '-=0.8');
});

// Section headings with scroll trigger
gsap.utils.toArray('.section-title').forEach(el => {
    gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out'
    });
});

// Service cards stagger
gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        opacity: 0, y: 50, duration: 0.7, delay: i * 0.1, ease: 'power3.out'
    });
});

/* ═══════════════════════════════════════
   DARK MODE TOGGLE
═══════════════════════════════════════ */
const darkToggle = document.getElementById('darkToggle');
const darkIcon = document.getElementById('darkIcon');
const htmlEl = document.documentElement;

function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    darkIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

    // Re-init particles with correct color for theme
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        window.pJSDom = [];
    }
    initParticles(theme === 'light');
}

darkToggle.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

/* ═══════════════════════════════════════
   NAVBAR SCROLL EFFECTS
═══════════════════════════════════════ */
const navbar = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Shrink navbar
    if (scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top visibility
    const backToTop = document.getElementById('backToTop');
    if (scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Active nav link highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ═══════════════════════════════════════
   ANIMATED STAT COUNTERS
═══════════════════════════════════════ */
function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target + '+';
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

const countersStarted = new Set();
const statNumbers = document.querySelectorAll('.stat-number[data-count]');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted.has(entry.target)) {
            countersStarted.add(entry.target);
            const target = parseInt(entry.target.getAttribute('data-count'));
            animateCounter(entry.target, target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

/* ═══════════════════════════════════════
   SKILL BAR ANIMATION
═══════════════════════════════════════ */
const skillBarsStarted = new Set();
const skillBars = document.querySelectorAll('.skill-bar[data-width]');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillBarsStarted.has(entry.target)) {
            skillBarsStarted.add(entry.target);
            const width = entry.target.getAttribute('data-width');
            setTimeout(() => {
                entry.target.style.width = width + '%';
            }, 200);
        }
    });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* ═══════════════════════════════════════
   CONTACT FORM – EMAILJS
═══════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const submitLoading = document.getElementById('submitLoading');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Client-side validation
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
        showFormMessage(formError, 'Please fill in all fields.');
        return;
    }

    if (!isValidEmail(email)) {
        showFormMessage(formError, 'Please enter a valid email address.');
        return;
    }

    // Show loading state
    submitBtn.disabled = true;
    submitText.classList.add('d-none');
    submitLoading.classList.remove('d-none');
    formSuccess.classList.add('d-none');
    formError.classList.add('d-none');

    try {
        await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);
        contactForm.reset();
        showFormMessage(formSuccess);
    } catch (error) {
        console.error('EmailJS error:', error);
        showFormMessage(formError);
    } finally {
        submitBtn.disabled = false;
        submitText.classList.remove('d-none');
        submitLoading.classList.add('d-none');
    }
});

function showFormMessage(el, msg) {
    if (msg) el.querySelector ? (el.innerHTML = `<i class="fas fa-triangle-exclamation me-2"></i>${msg}`) : null;
    el.classList.remove('d-none');
    setTimeout(() => el.classList.add('d-none'), 5000);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ═══════════════════════════════════════
   MOBILE NAVBAR – AUTO CLOSE ON LINK CLICK
═══════════════════════════════════════ */
const navMenu = document.getElementById('navMenu');
const bsCollapse = new bootstrap.Collapse(navMenu, { toggle: false });

document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('show')) {
            bsCollapse.hide();
        }
    });
});

/* ═══════════════════════════════════════
   GSAP CURSOR GLOW EFFECT (desktop only)
═══════════════════════════════════════ */
if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(108,99,255,0.05) 0%, transparent 65%);
    transform: translate(-50%, -50%);
    transition: transform 0.15s ease;
    top: 0; left: 0;
  `;
    document.body.appendChild(glow);

    window.addEventListener('mousemove', (e) => {
        gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.4, ease: 'power2.out' });
    });
}

/* ═══════════════════════════════════════
   SMOOTH SECTION TRANSITIONS VIA GSAP
═══════════════════════════════════════ */
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true
        },
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
    });
});

/* ═══════════════════════════════════════
   INJECT TYPED TEXT GRADIENT STYLE
═══════════════════════════════════════ */
const gradientStyle = document.createElement('style');
gradientStyle.textContent = `
  .gradient-type {
    background: linear-gradient(135deg, #6c63ff, #00d4ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;
document.head.appendChild(gradientStyle);

console.log('%c🚀 Portfolio built with passion! – Full Stack Developer',
    'background: linear-gradient(135deg, #6c63ff, #00d4ff); color: white; padding: 8px 16px; border-radius: 6px; font-weight: bold; font-size: 14px;');

/* 
   EDUCATION BAR ANIMATION (observer)
 */
const eduBarsStarted = new Set();
const eduBars = document.querySelectorAll('.edu-bar[data-width]');

const eduBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !eduBarsStarted.has(entry.target)) {
            eduBarsStarted.add(entry.target);
            const width = entry.target.getAttribute('data-width');
            setTimeout(() => { entry.target.style.width = width + '%'; }, 300);
        }
    });
}, { threshold: 0.3 });

eduBars.forEach(bar => eduBarObserver.observe(bar));

/* 
   GSAP EDUCATION SECTION ANIMATIONS
 */
gsap.utils.toArray('.edu-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        opacity: 0, x: -50, duration: 0.8, delay: i * 0.15, ease: 'power3.out'
    });
});

gsap.utils.toArray('.vision-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        opacity: 0, y: 40, duration: 0.8, delay: i * 0.15, ease: 'back.out(1.2)'
    });
});

gsap.utils.toArray('.ai-tool-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 90%', once: true },
        opacity: 0, scale: 0.8, duration: 0.6, delay: i * 0.08, ease: 'back.out(1.5)'
    });
});

/* 
   PROJECT CARD 3D TILT EFFECT
 */
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    });
});

/* 
   AI TOOL CARDS – PULSE GLOW ON HOVER
 */
document.querySelectorAll('.ai-tool-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
});
