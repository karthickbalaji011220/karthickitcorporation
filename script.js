// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, subject, message });
    
    // Show success message
    alert('Thank you for your message, ' + name + '! We will get back to you soon.');
    
    // Reset form
    this.reset();
});

// Scroll Animation for Header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.padding = '0.5rem 2rem';
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.padding = '1rem 2rem';
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    }
});

// Animate stats counter
const animateStats = () => {
    const statItems = document.querySelectorAll('.stat-item h3');
    const speed = 200;
    
    statItems.forEach(stat => {
        const target = parseInt(stat.innerText);
        const increment = target / speed;
        let current = 0;
        
        const updateNumber = () => {
            if (current < target) {
                current += increment;
                stat.innerText = Math.ceil(current) + '+';
                setTimeout(updateNumber, 1);
            } else {
                stat.innerText = target + '+';
            }
        };
        
        updateNumber();
    });
};

// Intersection Observer for stats animation
const statsSection = document.querySelector('.stats');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    observer.observe(statsSection);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Service card hover effects enhancement
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});
// Add to existing script.js file

// Active navigation highlighting
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setActiveNav();
    
    // Add smooth scrolling for anchor links within the same page
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Enhanced service card animations
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card, .mv-card, .team-member, .achievement-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
// Map functionality
function initMapFeatures() {
    // Add interactive features to the map
    const mapEmbed = document.querySelector('.map-embed iframe');
    const directionsBtn = document.querySelector('.directions-btn');
    
    if (mapEmbed && directionsBtn) {
        // Add loading state to map
        mapEmbed.addEventListener('load', function() {
            console.log('Map loaded successfully');
            // You can add more interactive features here
        });
        
        // Enhanced directions button functionality
        directionsBtn.addEventListener('click', function(e) {
            // You can add analytics tracking here
            console.log('Directions requested');
        });
    }
    
    // Branch office cards interaction
    const branchCards = document.querySelectorAll('.branch-card');
    branchCards.forEach(card => {
        card.addEventListener('click', function() {
            const location = this.querySelector('h4').textContent;
            console.log(`Selected branch: ${location}`);
            // You can add functionality to center map on this branch
        });
    });
}

// Animate map section on scroll
function animateMapOnScroll() {
    const mapSection = document.querySelector('.map-section');
    if (!mapSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const mapEmbed = entry.target.querySelector('.map-embed');
                const branchCards = entry.target.querySelectorAll('.branch-card');
                
                if (mapEmbed) {
                    mapEmbed.style.animationDelay = '0.2s';
                }
                
                branchCards.forEach((card, index) => {
                    card.style.animationDelay = `${0.4 + (index * 0.1)}s`;
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(mapSection);
}

// Initialize map features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMapFeatures();
    animateMapOnScroll();
    
    // Add smooth scroll to map section from navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === '#location') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const mapSection = document.getElementById('location');
                if (mapSection) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = mapSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
    });
});

// Optional: Add custom map controls
function addMapControls() {
    const mapEmbed = document.querySelector('.map-embed');
    if (!mapEmbed) return;
    
    // Create map controls overlay
    const overlay = document.createElement('div');
    overlay.className = 'map-overlay';
    overlay.innerHTML = `
        <div class="map-controls">
            <button class="map-control-btn" onclick="zoomInMap()">
                <i class="fas fa-search-plus"></i> Zoom In
            </button>
            <button class="map-control-btn" onclick="zoomOutMap()">
                <i class="fas fa-search-minus"></i> Zoom Out
            </button>
        </div>
    `;
    
    mapEmbed.parentNode.insertBefore(overlay, mapEmbed);
}

// Note: These zoom functions would require Google Maps API for full functionality
function zoomInMap() {
    // This is a placeholder for actual Google Maps API implementation
    console.log('Zoom in functionality would be implemented with Google Maps API');
    alert('Zoom functionality requires Google Maps API integration');
}

function zoomOutMap() {
    // This is a placeholder for actual Google Maps API implementation
    console.log('Zoom out functionality would be implemented with Google Maps API');
    alert('Zoom functionality requires Google Maps API integration');
}