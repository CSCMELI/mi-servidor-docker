// Navbar scroll effect
const header = document.getElementById('header');
const scrollToTop = document.querySelector('.scroll-to-top');
const whatsappFloating = document.querySelector('.btn-whatsapp-floating');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroHeight = hero ? hero.offsetHeight : 0;
    const btnPrimary = document.querySelector('.hero .btn-primary');
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Mostrar/ocultar flecha scroll to top y botón WhatsApp
    // Ocultar botón Contáctanos cuando se hace scroll fuera del hero
    if (currentScroll > heroHeight * 0.8) {
        if (scrollToTop) scrollToTop.classList.add('show');
        if (whatsappFloating) whatsappFloating.classList.add('show');
        if (btnPrimary) btnPrimary.style.opacity = '0';
        if (btnPrimary) btnPrimary.style.pointerEvents = 'none';
    } else {
        if (scrollToTop) scrollToTop.classList.remove('show');
        if (whatsappFloating) whatsappFloating.classList.remove('show');
        if (btnPrimary) btnPrimary.style.opacity = '1';
        if (btnPrimary) btnPrimary.style.pointerEvents = 'auto';
    }
    
    lastScroll = currentScroll;
});

// Menu toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const menuOverlay = document.getElementById('menu-overlay');
const navLinks = document.querySelectorAll('.nav-link');

function openMenu() {
    navMenu.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    navMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Open menu
if (navToggle) {
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        openMenu();
    });
}

// Close menu
if (navClose) {
    navClose.addEventListener('click', () => {
        closeMenu();
    });
}

// Close menu when clicking on overlay
if (menuOverlay) {
    menuOverlay.addEventListener('click', () => {
        closeMenu();
    });
}

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', scrollActive);

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service sections
document.querySelectorAll('.service-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

