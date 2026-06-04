/* ============================================
   JAVASCRIPT - SSK PUBLIC SCHOOL WEBSITE
   ============================================ */

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const dropdownLinks = document.querySelectorAll('.nav-dropdown > a');
const contactForm = document.getElementById('contactForm');

// ============================================
// Mobile Menu Toggle
// ============================================
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = menuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ============================================
// Mobile Dropdown Menu
// ============================================
dropdownLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Only prevent default on mobile
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const parent = link.parentElement;
            parent.classList.toggle('active');
        }
    });
});

// ============================================
// Close menu when link is clicked
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// ============================================
// Active Navigation Link
// ============================================
function setActiveNavLink() {
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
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
}

setActiveNavLink();

// ============================================
// Smooth Scroll to Section
// ============================================
window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

// ============================================
// Form Submission
// ============================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Simulate form submission (replace with actual backend call)
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = '✓ Message Sent!';
            contactForm.reset();
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// ============================================
// Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and elements for animation
document.querySelectorAll('.stat-card, .vm-card, .academic-card, .facility-card, .faculty-card, .admission-box').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// Window Resize Handler
// ============================================
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});


// ============================================
// Print Styles
// ============================================
const printStyles = document.createElement('style');
printStyles.textContent = `
    @media print {
        .menu-toggle,
        .top-header,
        .contact,
        .footer {
            display: none;
        }
        
        body {
            font-size: 12pt;
        }
    }
`;
document.head.appendChild(printStyles);

// ============================================
// Page Load Event
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('SSK Public School Website loaded successfully');

    // Initialize lazy loading for gallery images
    initLazyLoading();

    // Initialize sub-album gallery lightbox
    initGalleryLightbox();

    // Add page load animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Lazy Loading for Gallery Background Images
// ============================================
function initLazyLoading() {
    const lazyEls = document.querySelectorAll('[data-bg]');
    if (!lazyEls.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            el.style.backgroundImage = `url('${el.dataset.bg}')`;
            el.classList.add('loaded');
            observer.unobserve(el);
        });
    }, {
        rootMargin: '200px 0px',
        threshold: 0
    });

    lazyEls.forEach(el => observer.observe(el));
}

// ============================================
// Gallery Lightbox Functionality
// ============================================
function initGalleryLightbox() {
    const albumGrid = document.querySelector('.album-grid');
    if (!albumGrid) return; // Only initialize if an album grid exists on the page

    const albumItems = document.querySelectorAll('.album-item');
    if (albumItems.length === 0) return;

    // 1. Create and inject lightbox HTML structure dynamically if it doesn't exist
    let lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'gallery-lightbox';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <span class="lightbox-close" title="Close (Esc)">&times;</span>
            <span class="lightbox-arrow lightbox-arrow-left" title="Previous (Left Arrow)">&#10094;</span>
            <span class="lightbox-arrow lightbox-arrow-right" title="Next (Right Arrow)">&#10095;</span>
            <div class="lightbox-content">
                <img id="lightbox-img" src="" alt="Full Screen Gallery Image">
                <div id="lightbox-caption" class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(lightbox);
    }

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-arrow-left');
    const nextBtn = lightbox.querySelector('.lightbox-arrow-right');

    // 2. Extract image list from the current page's gallery
    const images = [];
    albumItems.forEach((item, index) => {
        const placeholder = item.querySelector('.image-placeholder');
        if (placeholder) {
            // Prefer data-bg (lazy-load source) over already-loaded style
            const url = placeholder.dataset.bg ||
                placeholder.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
            images.push({
                url: url,
                index: index
            });

            // Bind click event to open lightbox at this image
            item.addEventListener('click', () => {
                openLightbox(index);
            });
        }
    });

    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.classList.add('lightbox-open');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.classList.remove('lightbox-open');
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightboxContent();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightboxContent();
    }

    function updateLightboxContent() {
        const image = images[currentIndex];
        if (image) {
            lightboxImg.src = image.url;
            const albumTitleEl = document.querySelector('.album-title');
            const albumTitle = albumTitleEl ? albumTitleEl.textContent.trim() : 'Gallery';
            lightboxCaption.textContent = `${albumTitle} - Image ${currentIndex + 1} of ${images.length}`;
        }
    }

    // Click navigation listeners
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrev();
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });

    // Close when clicking dark background area
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard listener support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNext();
        } else if (e.key === 'ArrowLeft') {
            showPrev();
        }
    });
}

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ============================================
// Console Branding
// ============================================
console.log(
    '%c SSK PUBLIC SCHOOL ',
    'background: linear-gradient(135deg, #0B3D6B 0%, #1B6B4A 100%); color: #D4A962; font-size: 16px; font-weight: bold; padding: 10px 20px; border-radius: 4px;'
);
console.log('%c Excellence in Education', 'color: #1B6B4A; font-size: 12px; font-weight: 500;');
