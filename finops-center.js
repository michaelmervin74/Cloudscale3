/**
 * FinOps Center Page JavaScript
 * Interactive functionality for the FinOps Center page
 */

document.addEventListener('DOMContentLoaded', function() {
    initFinOpsPage();
});

function initFinOpsPage() {
    initPersonaTabs();
    initSimplifiesNavigation();
    initVideoButtons();
    initPricingButtons();
    initScrollAnimations();
    initMobileOptimizations();
}

/**
 * Persona Tabs Functionality
 */
function initPersonaTabs() {
    const personaTabs = document.querySelectorAll('.persona-tab');
    const personaContent = document.querySelector('.persona-content');
    
    // Persona data for different roles
    const personaData = {
        'financial-admins': {
            name: 'Financial Admins',
            description: 'Financial Admins play a key role in FinOps Center. They have Ownership over many of the key CFM process and have visibility across financial budgets.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        },
        'vendor-management': {
            name: 'Vendor Management',
            description: 'Vendor Management teams oversee AWS relationships and contracts, ensuring optimal pricing and service levels.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        },
        'business-unit': {
            name: 'Business Unit',
            description: 'Business Unit leaders need clear visibility into their AWS spending to make informed decisions about resource allocation.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        },
        'department-manager': {
            name: 'Department Manager',
            description: 'Department Managers require detailed insights into their team\'s AWS usage to optimize costs and improve efficiency.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        },
        'portfolio-manager': {
            name: 'Portfolio Manager',
            description: 'Portfolio Managers oversee multiple projects and need comprehensive reporting across all AWS resources.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        },
        'product-owners': {
            name: 'Product Owners',
            description: 'Product Owners need to understand the cost implications of their development decisions and resource usage.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        },
        'cloud-engineers': {
            name: 'Cloud Engineers',
            description: 'Cloud Engineers require detailed technical insights to optimize infrastructure and reduce costs.',
            icon: 'assets/c19e8b6e4e0069dae0c968c9707d977504820781.svg'
        }
    };
    
    personaTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const persona = this.getAttribute('data-persona');
            
            // Update active tab
            personaTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update persona content
            updatePersonaContent(persona, personaData[persona]);
            
            // Track interaction
            trackEvent('persona_tab_click', { persona });
        });
    });
}

function updatePersonaContent(persona, data) {
    const personaName = document.querySelector('.persona-name');
    const personaDescription = document.querySelector('.persona-description');
    const personaIcon = document.querySelector('.persona-icon-img');
    
    if (personaName && personaDescription && personaIcon) {
        // Animate out
        personaName.style.opacity = '0';
        personaDescription.style.opacity = '0';
        
        setTimeout(() => {
            // Update content
            personaName.textContent = data.name;
            personaDescription.textContent = data.description;
            personaIcon.src = data.icon;
            
            // Animate in
            personaName.style.opacity = '1';
            personaDescription.style.opacity = '1';
        }, 200);
    }
}

/**
 * Simplifies Navigation
 */
function initSimplifiesNavigation() {
    const navDots = document.querySelectorAll('.nav-dot');
    const simplifiesGrid = document.querySelector('.simplifies-grid');
    
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            // Update active dot
            navDots.forEach(d => d.style.opacity = '0.5');
            this.style.opacity = '1';
            
            // Scroll to section
            const cardWidth = 503 + 30; // card width + gap
            const scrollPosition = index * cardWidth;
            
            simplifiesGrid.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            
            // Track interaction
            trackEvent('simplifies_nav_click', { section: index });
        });
    });
    
    // Auto-update active dot on scroll
    simplifiesGrid.addEventListener('scroll', function() {
        const scrollLeft = this.scrollLeft;
        const cardWidth = 503 + 30;
        const activeIndex = Math.round(scrollLeft / cardWidth);
        
        navDots.forEach((dot, index) => {
            dot.style.opacity = index === activeIndex ? '1' : '0.5';
        });
    });
}

/**
 * Video Button Functionality
 */
function initVideoButtons() {
    const videoButtons = document.querySelectorAll('.hero-button.video, .play-button');
    
    videoButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Track video interaction
            trackEvent('video_click', { 
                location: this.closest('.hero-button') ? 'hero' : 'persona' 
            });
            
            // Show video modal or redirect to video
            showVideoModal();
        });
    });
}

function showVideoModal() {
    // Create modal for video
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="video-modal-overlay">
            <div class="video-modal-content">
                <button class="video-modal-close">&times;</button>
                <div class="video-container">
                    <iframe src="about:blank" frameborder="0" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.video-modal-close');
    const overlay = modal.querySelector('.video-modal-overlay');
    
    closeBtn.addEventListener('click', () => modal.remove());
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) modal.remove();
    });
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .video-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        .video-modal-overlay {
            background: rgba(0, 0, 0, 0.8);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .video-modal-content {
            background: #222;
            border-radius: 12px;
            padding: 20px;
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
        }
        .video-modal-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            z-index: 1;
        }
        .video-container {
            width: 800px;
            height: 450px;
        }
        .video-container iframe {
            width: 100%;
            height: 100%;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Pricing Button Functionality
 */
function initPricingButtons() {
    const pricingButtons = document.querySelectorAll('.pricing-button');
    
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const plan = this.closest('.pricing-card').querySelector('.pricing-title').textContent;
            const action = this.textContent.trim();
            
            // Track pricing interaction
            trackEvent('pricing_click', { 
                plan: plan,
                action: action 
            });
            
            // Handle different actions
            if (action === 'Try for Free') {
                showTrialModal(plan);
            } else if (action === 'Buy Now') {
                showPurchaseModal(plan);
            }
        });
    });
}

function showTrialModal(plan) {
    alert(`Starting free trial for ${plan}. This would typically redirect to a trial signup page.`);
}

function showPurchaseModal(plan) {
    alert(`Initiating purchase for ${plan}. This would typically redirect to a checkout page.`);
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Track section visibility
                const sectionName = entry.target.className.split(' ')[0];
                trackEvent('section_view', { section: sectionName });
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('.why-section, .simplifies-section, .features-section, .better-together-section, .pricing-section');
    sections.forEach(section => {
        section.classList.add('animate-on-scroll');
        observer.observe(section);
    });
}

/**
 * Mobile Optimizations
 */
function initMobileOptimizations() {
    // Handle mobile menu for FinOps page
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('show');
        });
    }
    
    // Optimize simplifies grid for mobile
    const simplifiesGrid = document.querySelector('.simplifies-grid');
    if (simplifiesGrid && window.innerWidth <= 768) {
        simplifiesGrid.style.scrollSnapType = 'x mandatory';
        
        const cards = simplifiesGrid.querySelectorAll('.simplifies-card');
        cards.forEach(card => {
            card.style.scrollSnapAlign = 'start';
        });
    }
}

/**
 * Utility Functions
 */
function trackEvent(eventName, data = {}) {
    // Basic event tracking
    console.log(`Event: ${eventName}`, data);
    
    // In a real implementation, this would send to analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, data);
    }
}

/**
 * Performance Optimizations
 */
function initPerformanceOptimizations() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Preload critical resources
    const criticalImages = [
        'assets/09d66a335eb01bfc9b56cf415ea73eb71a3e4655.png',
        'assets/29ea4762ca202155d673c33cefb664ffaf014998.png'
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
 * Accessibility Enhancements
 */
function initAccessibility() {
    // Keyboard navigation for persona tabs
    const personaTabs = document.querySelectorAll('.persona-tab');
    personaTabs.forEach(tab => {
        tab.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Focus management for modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.querySelector('.video-modal');
            if (modal) {
                modal.remove();
            }
        }
    });
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', function() {
    initFinOpsPage();
    initPerformanceOptimizations();
    initAccessibility();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initFinOpsPage,
        initPersonaTabs,
        initSimplifiesNavigation,
        initVideoButtons,
        initPricingButtons
    };
}
