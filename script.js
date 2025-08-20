// Initialize AOS (Animate on Scroll) library
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', function() {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add a subtle animation to the toggle button
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 150);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Smooth Scrolling Function
function smoothScroll(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const headerOffset = 80; // Adjust based on your header height
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Portfolio/Services Filtering System
class PortfolioFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.serviceCards = document.querySelectorAll('.service-card');
        this.activeFilter = 'all';
        this.isAnimating = false;
        
        this.init();
    }
    
    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                if (!this.isAnimating) {
                    this.handleFilterClick(e.target);
                }
            });
        });
    }
    
    handleFilterClick(clickedButton) {
        const filter = clickedButton.getAttribute('data-filter');
        
        if (filter === this.activeFilter) return;
        
        // Update active button
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        clickedButton.classList.add('active');
        
        this.activeFilter = filter;
        this.filterCards();
    }
    
    filterCards() {
        this.isAnimating = true;
        
        // Hide all cards first
        this.serviceCards.forEach(card => {
            card.style.transform = 'scale(0.8)';
            card.style.opacity = '0';
        });
        
        setTimeout(() => {
            this.serviceCards.forEach((card, index) => {
                const cardCategory = card.getAttribute('data-category');
                const shouldShow = this.activeFilter === 'all' || cardCategory === this.activeFilter;
                
                if (shouldShow) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.transform = 'scale(1)';
                        card.style.opacity = '1';
                    }, index * 100); // Staggered animation
                } else {
                    card.style.display = 'none';
                }
            });
            
            setTimeout(() => {
                this.isAnimating = false;
            }, 800);
        }, 300);
    }
}

// Modal System
class ModalSystem {
    constructor() {
        this.modals = document.querySelectorAll('.modal');
        this.body = document.body;
        this.init();
    }
    
    init() {
        // Close modal when clicking outside
        this.modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openModal = document.querySelector('.modal.show');
                if (openModal) {
                    this.closeModal(openModal.id);
                }
            }
        });
    }
    
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            this.body.style.overflow = 'hidden'; // Prevent background scrolling
            
            // Focus trap for accessibility
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            if (focusableElements.length > 0) {
                focusableElements[0].focus();
            }
        }
    }
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            this.body.style.overflow = ''; // Restore scrolling
        }
    }
}

// Global modal functions (for HTML onclick attributes)
function openModal(modalId) {
    modalSystem.openModal(modalId);
}

function closeModal(modalId) {
    modalSystem.closeModal(modalId);
}

// Scroll-triggered animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver(
                this.handleIntersection.bind(this),
                this.observerOptions
            );
            
            // Observe elements that don't have AOS
            const elementsToObserve = document.querySelectorAll('.service-card, .filter-btn');
            elementsToObserve.forEach(el => {
                this.observer.observe(el);
            });
        }
    }
    
    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0.1s';
                entry.target.classList.add('animate-in');
            }
        });
    }
}

// Lazy Loading for Images
class LazyImageLoader {
    constructor() {
        this.images = document.querySelectorAll('img[src*="unsplash"]');
        this.imageObserver = null;
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            this.imageObserver = new IntersectionObserver(
                this.handleImageIntersection.bind(this),
                { threshold: 0.1 }
            );
            
            this.images.forEach(img => {
                this.imageObserver.observe(img);
            });
        }
    }
    
    handleImageIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                this.loadImage(img);
                this.imageObserver.unobserve(img);
            }
        });
    }
    
    loadImage(img) {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
            img.style.filter = 'none';
        });
        
        img.addEventListener('error', () => {
            img.style.opacity = '0.5';
            img.alt = 'Image failed to load';
        });
    }
}

// Performance optimization: Throttled scroll handler
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Smooth scroll progress indicator
class ScrollProgress {
    constructor() {
        this.progressBar = this.createProgressBar();
        this.init();
    }
    
    createProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #6366f1, #8b5cf6);
            z-index: 1001;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        return progressBar;
    }
    
    init() {
        const updateProgress = throttle(() => {
            const scrolled = window.pageYOffset;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrolled / maxScroll) * 100;
            this.progressBar.style.width = `${Math.min(progress, 100)}%`;
        }, 10);
        
        window.addEventListener('scroll', updateProgress);
    }
}

// Enhanced Card Interactions
class CardInteractions {
    constructor() {
        this.cards = document.querySelectorAll('.service-card');
        this.init();
    }
    
    init() {
        this.cards.forEach(card => {
            // Add tilt effect on mouse move
            card.addEventListener('mousemove', this.handleMouseMove.bind(this));
            card.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
            
            // Add click to card functionality
            card.addEventListener('click', this.handleCardClick.bind(this));
        });
    }
    
    handleMouseMove(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }
    
    handleMouseLeave(e) {
        const card = e.currentTarget;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
    
    handleCardClick(e) {
        const card = e.currentTarget;
        const viewDetailsBtn = card.querySelector('.card-btn');
        
        // If clicking on the card but not on other interactive elements
        if (viewDetailsBtn && !e.target.closest('.card-link') && !e.target.closest('.card-btn')) {
            viewDetailsBtn.click();
        }
    }
}

// Search functionality (bonus feature)
class SearchFilter {
    constructor() {
        this.createSearchInput();
        this.cards = document.querySelectorAll('.service-card');
        this.init();
    }
    
    createSearchInput() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.style.cssText = `
            display: flex;
            justify-content: center;
            margin-bottom: 30px;
        `;
        
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.id = 'searchInput';
        searchInput.placeholder = 'Search services...';
        searchInput.style.cssText = `
            padding: 12px 20px;
            border: 2px solid var(--border-color);
            border-radius: 50px;
            background: var(--bg-primary);
            color: var(--text-primary);
            font-size: 16px;
            width: 300px;
            max-width: 100%;
            transition: all 0.3s ease;
        `;
        
        searchInput.addEventListener('focus', function() {
            this.style.borderColor = 'var(--primary-color)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
        
        searchInput.addEventListener('blur', function() {
            this.style.borderColor = 'var(--border-color)';
            this.style.boxShadow = 'none';
        });
        
        searchContainer.appendChild(searchInput);
        
        const filterButtons = document.querySelector('.filter-buttons');
        filterButtons.parentNode.insertBefore(searchContainer, filterButtons.nextSibling);
        
        this.searchInput = searchInput;
    }
    
    init() {
        this.searchInput.addEventListener('input', this.handleSearch.bind(this));
    }
    
    handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        this.cards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const description = card.querySelector('.card-description').textContent.toLowerCase();
            const category = card.getAttribute('data-category').toLowerCase();
            
            const matches = title.includes(searchTerm) || 
                          description.includes(searchTerm) || 
                          category.includes(searchTerm);
            
            if (matches || searchTerm === '') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// Mobile Navigation Handler
class MobileNavigation {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.header = document.getElementById('header');
        this.init();
    }
    
    init() {
        // Hamburger menu toggle
        this.hamburger.addEventListener('click', () => {
            this.toggleMobileMenu();
        });
        
        // Close mobile menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.header.classList.add('scrolled');
            } else {
                this.header.classList.remove('scrolled');
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.hamburger.contains(e.target) && !this.navMenu.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.closeMobileMenu();
            }
        });
    }
    
    toggleMobileMenu() {
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is open
        if (this.navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    
    closeMobileMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialize all features when DOM is loaded
let portfolioFilter, modalSystem, scrollAnimations, lazyImageLoader, 
    scrollProgress, cardInteractions, searchFilter, mobileNavigation;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    portfolioFilter = new PortfolioFilter();
    modalSystem = new ModalSystem();
    scrollAnimations = new ScrollAnimations();
    lazyImageLoader = new LazyImageLoader();
    scrollProgress = new ScrollProgress();
    cardInteractions = new CardInteractions();
    mobileNavigation = new MobileNavigation();
    
    // Add search after a delay to ensure other elements are loaded
    setTimeout(() => {
        searchFilter = new SearchFilter();
    }, 500);
    
    // Add some visual feedback for loading
    document.body.classList.add('loaded');
});

// Loading animation
const style = document.createElement('style');
style.textContent = `
    body:not(.loaded) {
        opacity: 0;
    }
    
    body.loaded {
        opacity: 1;
        transition: opacity 0.3s ease;
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .search-container input:focus {
        outline: none;
        border-color: var(--primary-color) !important;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1) !important;
    }
`;
document.head.appendChild(style);

// Error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.style.opacity = '0.5';
        e.target.alt = 'Image temporarily unavailable';
        console.warn('Image failed to load:', e.target.src);
    }
}, true);

// Performance monitoring (optional)
if (typeof PerformanceObserver !== 'undefined') {
    const perfObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
                console.log('LCP:', entry.startTime);
            }
        }
    });
    
    try {
        perfObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
        console.log('Performance observer not supported');
    }
}

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PortfolioFilter,
        ModalSystem,
        smoothScroll,
        openModal,
        closeModal
    };
}
