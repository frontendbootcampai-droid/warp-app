// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active state to navigation items
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', function() {
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards for animation
const cards = document.querySelectorAll('.dev-card, .extension-card');
cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Install button click handler
const installButtons = document.querySelectorAll('.install-btn');
installButtons.forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.extension-card').querySelector('.product-name').textContent;
        
        // Add a visual feedback
        this.style.background = 'rgba(139, 92, 246, 0.3)';
        this.textContent = 'Installing...';
        
        // Simulate installation
        setTimeout(() => {
            this.innerHTML = '<span>✓ Installed</span>';
            this.style.background = 'rgba(16, 185, 129, 0.3)';
        }, 1500);
        
        // Reset after 3 seconds
        setTimeout(() => {
            this.innerHTML = '<span>Install Extension</span><span class="btn-icon">↓</span>';
            this.style.background = 'rgba(0, 0, 0, 0.5)';
        }, 4000);
        
        console.log(`Installing ${productName}...`);
    });
});

// Download button handler
const downloadBtn = document.querySelector('.download-btn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
        this.textContent = 'Downloading...';
        
        setTimeout(() => {
            this.textContent = '✓ Downloaded';
            this.style.background = 'rgba(16, 185, 129, 0.3)';
        }, 2000);
        
        setTimeout(() => {
            this.textContent = 'Download App';
            this.style.background = 'linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(204, 204, 204, 0.088) 20.175%, rgba(0, 0, 0, 0) 100%)';
        }, 4000);
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = `${1 - scrolled * 0.002}`;
    }
});

// Add hover effect to cards
const allCards = document.querySelectorAll('.dev-card, .extension-card');
allCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 20px 60px rgba(139, 92, 246, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// Typing effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Globe animation in footer
const globe = document.querySelector('.globe-animation');
if (globe) {
    let rotation = 0;
    setInterval(() => {
        rotation += 1;
        globe.style.background = `
            radial-gradient(circle at ${50 + Math.sin(rotation * 0.02) * 20}% ${50 + Math.cos(rotation * 0.02) * 20}%, 
            rgba(139, 92, 246, 0.3) 0%, 
            transparent 70%)
        `;
    }, 50);
}

// Dynamic noise texture pattern
function createNoisePattern() {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    
    const imageData = ctx.createImageData(canvas.width, canvas.height);
    const data = imageData.data;
    
    for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255;
        data[i] = value;
        data[i + 1] = value;
        data[i + 2] = value;
        data[i + 3] = 25;
    }
    
    ctx.putImageData(imageData, 0, 0);
    return canvas.toDataURL();
}

// Apply noise texture
const noiseTexture = document.querySelector('.noise-texture');
if (noiseTexture) {
    noiseTexture.style.backgroundImage = `url(${createNoisePattern()})`;
    noiseTexture.style.backgroundRepeat = 'repeat';
}

// Console message
console.log('%cEnigma-AI', 'font-size: 24px; font-weight: bold; color: #8B5CF6;');
console.log('%cWelcome to Enigma AI Landing Page! 🚀', 'font-size: 14px; color: #D9D9D9;');

// Preload images on hover (performance optimization)
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('mouseenter', function() {
        if (!this.complete) {
            this.loading = 'eager';
        }
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}
