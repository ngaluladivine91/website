// Navigation Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle (Basic implementation)
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        // In a real app, you'd toggle a class on navLinks or show a mobile-specific overlay
        console.log('Mobile menu toggled');
        // Example: navLinks.classList.toggle('active');
    });
}

// Cart Functionality (Simulation)
let cartCountValue = 0;
const cartCountDisplay = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCountValue++;
        if (cartCountDisplay) {
            cartCountDisplay.textContent = cartCountValue;
            
            // Subtle animation for feedback
            cartCountDisplay.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCountDisplay.style.transform = 'scale(1)';
            }, 200);
        }
        
        // Change button text temporarily
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.style.backgroundColor = '#D4AF37';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 1500);
    });
});

// Newsletter Form Simulation
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        const button = newsletterForm.querySelector('button');
        
        button.textContent = 'Sent!';
        button.disabled = true;
        newsletterForm.querySelector('input').value = '';
        
        setTimeout(() => {
            button.textContent = 'Join';
            button.disabled = false;
        }, 3000);
    });
}

// Reveal animations on scroll (Simple Observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.category-card, .product-item, .section-header').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});
