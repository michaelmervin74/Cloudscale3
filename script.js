/**
 * CloudScal3 Homepage JavaScript
 * Comprehensive interactive features and animations
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initSmoothScrolling();
    initAnimations();
    initInteractiveElements();
    initAccessibility();
    initPerformance();
    initAnalytics();
});

/**
 * Navigation System
 */
function initNavigation() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const dropdowns = document.querySelectorAll('.dropdown-toggle');
    
    // Mobile menu toggle
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('show');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
        });
    }
    
    // Dropdown functionality
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            e.preventDefault();
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Close all other dropdowns
            dropdowns.forEach(other => {
                if (other !== this) {
                    other.setAttribute('aria-expanded', 'false');
                    const otherMenu = other.nextElementSibling;
                    if (otherMenu) otherMenu.classList.remove('show');
                }
            });
            
            // Toggle current dropdown
            this.setAttribute('aria-expanded', !isExpanded);
            const dropdownMenu = this.nextElementSibling;
            if (dropdownMenu) dropdownMenu.classList.toggle('show');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.setAttribute('aria-expanded', 'false');
                const dropdownMenu = dropdown.nextElementSibling;
                if (dropdownMenu) dropdownMenu.classList.remove('show');
            });
        }
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('show')) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    });
}

/**
 * Smooth Scrolling
 */
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Animations and Effects
 */
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.product-card, .mission-item, .superpower-item, .stat-item, .resource-item, .featured-resource');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
    
    // Hero section parallax effect
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // CTA button hover effects
    const ctaButtons = document.querySelectorAll('.cta-button, .product-cta, .resources-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

/**
 * Interactive Elements
 */
function initInteractiveElements() {
    // Superpowers section interactive elements - FIXED ACCORDION
    const superpowerItems = document.querySelectorAll('.superpower-item');
    superpowerItems.forEach(item => {
        const title = item.querySelector('.superpower-title');
        const description = item.querySelector('.superpower-description');
        const arrow = item.querySelector('.superpower-arrow');
        
        if (title && description && arrow) {
            // Add click event to the entire item
            item.addEventListener('click', function() {
                const isExpanded = description.classList.contains('expanded');
                
                // Close all other descriptions
                superpowerItems.forEach(otherItem => {
                    const otherDesc = otherItem.querySelector('.superpower-description');
                    const otherArrow = otherItem.querySelector('.superpower-arrow');
                    if (otherDesc && otherArrow && otherItem !== this) {
                        otherDesc.classList.remove('expanded');
                        otherArrow.classList.remove('expanded');
                    }
                });
                
                // Toggle current description
                if (isExpanded) {
                    description.classList.remove('expanded');
                    arrow.classList.remove('expanded');
                } else {
                    description.classList.add('expanded');
                    arrow.classList.add('expanded');
                }
            });
            
            // Add hover effect for better UX
            item.addEventListener('mouseenter', function() {
                if (!description.classList.contains('expanded')) {
                    title.style.color = 'var(--primary-green)';
                }
            });
            
            item.addEventListener('mouseleave', function() {
                if (!description.classList.contains('expanded')) {
                    title.style.color = 'var(--white)';
                }
            });
        }
    });
    
    // Resource cards hover effects
    const resourceItems = document.querySelectorAll('.resource-item, .featured-resource');
    resourceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Social media links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList.contains('youtube') ? 'YouTube' : 'LinkedIn';
            const url = this.getAttribute('href') || '#';
            
            // Add click tracking
            trackEvent('social_click', { platform, url });
            
            // Open in new tab
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    });
}

/**
 * Accessibility Enhancements
 */
function initAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-green);
        color: var(--gray-0);
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Keyboard navigation for dropdowns
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close all dropdowns and mobile menu
            const dropdowns = document.querySelectorAll('.dropdown-toggle');
            dropdowns.forEach(dropdown => {
                dropdown.setAttribute('aria-expanded', 'false');
                const dropdownMenu = dropdown.nextElementSibling;
                if (dropdownMenu) dropdownMenu.classList.remove('show');
            });
            
            const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            const navMenu = document.querySelector('.nav-menu');
            if (mobileMenuToggle && navMenu) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        }
    });
    
    // Focus management for modals and dropdowns
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    function trapFocus(element) {
        const focusableContent = element.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
    
    // Apply focus trapping to dropdowns
    const dropdownMenus = document.querySelectorAll('.dropdown-menu');
    dropdownMenus.forEach(menu => {
        if (menu.classList.contains('show')) {
            trapFocus(menu);
        }
    });
}

/**
 * Performance Optimizations
 */
function initPerformance() {
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Debounced scroll handler
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Optimized scroll handler
    const optimizedScrollHandler = debounce(function() {
        // Handle scroll-based animations and effects
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        
        if (header) {
            if (scrolled > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }, 16); // ~60fps
    
    window.addEventListener('scroll', optimizedScrollHandler);
    
    // Preload critical resources
    const criticalImages = [
        'assets/09d66a335eb01bfc9b56cf415ea73eb71a3e4655.png', // Logo
        'assets/174af52dc7d350ec0499834476bc3836db4fa0fc.png'  // Hero background
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

/**
 * Analytics and Tracking
 */
function initAnalytics() {
    // Simple analytics tracking
    function trackEvent(eventName, properties = {}) {
        // You can integrate with Google Analytics, Mixpanel, etc.
        console.log('Event tracked:', eventName, properties);
        
        // Example: Send to Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, properties);
        }
    }
    
    // Track page views
    trackEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href
    });
    
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.cta-button, .product-cta, .resources-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackEvent('cta_click', {
                button_text: buttonText,
                button_location: this.closest('section')?.className || 'unknown'
            });
        });
    });
    
    // Track form interactions (if any forms are added later)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            trackEvent('form_submit', {
                form_id: form.id || 'unknown',
                form_action: form.action
            });
        });
    });
    
    // Track scroll depth
    let maxScrollDepth = 0;
    const scrollDepthObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target;
                const sectionName = section.className.split(' ')[0];
                const scrollPercentage = Math.round((entry.boundingClientRect.top / window.innerHeight) * 100);
                
                if (scrollPercentage > maxScrollDepth) {
                    maxScrollDepth = scrollPercentage;
                    trackEvent('scroll_depth', {
                        section: sectionName,
                        depth_percentage: maxScrollDepth
                    });
                }
            }
        });
    }, { threshold: 0.5 });
    
    // Observe all sections for scroll depth tracking
    const sections = document.querySelectorAll('section');
    sections.forEach(section => scrollDepthObserver.observe(section));
}

/**
 * Utility Functions
 */
const Utils = {
    // Smooth scroll to element
    scrollToElement: function(element, offset = 0) {
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    },
    
    // Check if element is in viewport
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },
    
    // Add CSS class with animation
    addClassWithAnimation: function(element, className) {
        element.classList.add(className);
        element.addEventListener('animationend', function() {
            element.classList.remove(className);
        }, { once: true });
    },
    
    // Format numbers with commas
    formatNumber: function(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },
    
    // Debounce function
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

/**
 * Error Handling
 */
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You can send error reports to your analytics service
});

/**
 * Performance Monitoring
 */
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Utils };
}
