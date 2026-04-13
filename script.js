// =============================
//  CUSTOM CURSOR
// =============================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor grow on hover over links/buttons
document.querySelectorAll('a, button, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursorFollower.style.width = '56px';
        cursorFollower.style.height = '56px';
        cursorFollower.style.opacity = '0.25';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        cursorFollower.style.width = '36px';
        cursorFollower.style.height = '36px';
        cursorFollower.style.opacity = '0.5';
    });
});

// =============================
//  NAVBAR SCROLL EFFECT
// =============================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// =============================
//  HAMBURGER / MOBILE MENU
// =============================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
}

// Close on outside click
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        closeMenu();
    }
});

// =============================
//  SMOOTH SCROLL
// =============================
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

// Intercept all anchor link clicks
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// =============================
//  SCROLL REVEAL
// =============================
const revealElements = document.querySelectorAll(
    '.about-grid, .projects-header, .project-card, .skill-item, .contact-grid, .contact-title, .section-title, .about-label, .projects-label, .skills-label, .contact-label'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// Staggered project cards
const projectCards = document.querySelectorAll('.project-card');
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const cards = document.querySelectorAll('.project-card');
            cards.forEach((card, i) => {
                setTimeout(() => card.classList.add('visible'), i * 120);
            });
            cardObserver.disconnect();
        }
    });
}, { threshold: 0.1 });

const firstCard = document.querySelector('.project-card');
if (firstCard) cardObserver.observe(firstCard);

// =============================
//  SKILL BAR ANIMATION
// =============================
const skillSection = document.getElementById('skills');
let skillsAnimated = false;

const skillObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !skillsAnimated) {
        skillsAnimated = true;
        document.querySelectorAll('.skill-fill').forEach((bar, i) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, i * 120);
        });
    }
}, { threshold: 0.3 });

if (skillSection) skillObserver.observe(skillSection);

// =============================
//  CONTACT FORM
// =============================
function sendMessage() {
    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const message = document.getElementById('fmessage').value.trim();

    if (!name || !email || !message) {
        // Shake empty fields
        [fname, femail, fmessage].forEach(id => {
            const el = document.getElementById(id);
            if (el && !el.value.trim()) {
                el.style.borderColor = '#ff4444';
                el.style.animation = 'shake 0.3s ease';
                setTimeout(() => {
                    el.style.animation = '';
                    el.style.borderColor = '';
                }, 400);
            }
        });
        return;
    }

    const btn = document.getElementById('sendBtn');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate send (no backend)
    setTimeout(() => {
        btn.textContent = 'Sent! ✓';
        btn.style.background = '#4caf50';
        document.getElementById('formSuccess').classList.add('show');
        document.getElementById('fname').value = '';
        document.getElementById('femail').value = '';
        document.getElementById('fmessage').value = '';
        setTimeout(() => {
            btn.textContent = 'Send Message ✦';
            btn.style.background = '';
            btn.disabled = false;
            document.getElementById('formSuccess').classList.remove('show');
        }, 4000);
    }, 1200);
}

// Add shake keyframe
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-6px); }
    75% { transform: translateX(6px); }
  }
`;
document.head.appendChild(styleSheet);

// =============================
//  HERO PARALLAX (subtle)
// =============================
const heroBgText = document.querySelector('.hero-bg-text');
const heroPhoto = document.querySelector('.hero-photo-wrap');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (heroBgText) {
        heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.15}px))`;
    }
    if (heroPhoto) {
        heroPhoto.style.transform = `translateY(${scrollY * 0.08}px)`;
    }
});

// =============================
//  ACTIVE NAV HIGHLIGHT
// =============================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = 'var(--white)';
        }
    });
});

console.log('%cAbel Jose Saji — Portfolio', 'color: #ff5c00; font-family: monospace; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS & JavaScript', 'color: #888; font-family: monospace;');