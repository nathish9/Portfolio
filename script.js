// ============================================
// Premium Portfolio JavaScript
// ============================================
// Features:
// - Theme persistence (dark default, respects saved preference)
// - IntersectionObserver reveal animations with stagger
// - Smooth scrolling for navigation links
// - Clickable project cards (data-url support)
// - Mobile menu toggle
// - Respects prefers-reduced-motion
// ============================================

// ============================================
// Theme Management (Load before DOM)
// ============================================
(function() {
    // Check localStorage for saved preference (key: nm_theme_choice)
    const storedTheme = localStorage.getItem('nm_theme_choice');
    
    // Default to dark, but respect saved light preference if exists
    if (storedTheme === 'light') {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
    } else {
        // Default to dark
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    }
})();

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Mobile Menu Toggle
    // ============================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const isHidden = mobileMenu.classList.toggle('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', !isHidden);
            
            // Toggle icon between hamburger and X
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                if (isHidden) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
    
    // ============================================
    // Smooth Scrolling for Navigation Links
    // ============================================
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Calculate offset for sticky header
                const headerHeight = 80;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // Premium Scroll Reveal with Intersection Observer
    // ============================================
    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const staggerDelay = prefersReducedMotion ? 0 : 100;
    
    const revealObserverOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };
    
    // Main reveal observer for sections
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Trigger stagger animation for children (respect reduced motion)
                const children = entry.target.querySelectorAll('.reveal-child');
                children.forEach((child, index) => {
                    if (prefersReducedMotion) {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    } else {
                        setTimeout(() => {
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        }, index * staggerDelay);
                    }
                });
                
                // Stop observing after reveal
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);
    
    // Observe all sections with reveal class
    const revealSections = document.querySelectorAll('.reveal');
    revealSections.forEach(section => {
        revealObserver.observe(section);
    });
    
    // ============================================
    // Hero Section Immediate Reveal (No scroll needed)
    // ============================================
    const heroSection = document.getElementById('home');
    if (heroSection && heroSection.classList.contains('reveal')) {
        // Reveal hero immediately on load (respect reduced motion)
        const heroDelay = prefersReducedMotion ? 0 : 100;
        const heroStagger = prefersReducedMotion ? 0 : 150;
        
        setTimeout(() => {
            heroSection.classList.add('revealed');
            const heroChildren = heroSection.querySelectorAll('.reveal-child');
            heroChildren.forEach((child, index) => {
                if (prefersReducedMotion) {
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                } else {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * heroStagger);
                }
            });
        }, heroDelay);
    }
    
    // ============================================
    // Clickable Project Cards (data-url support)
    // ============================================
    const projectCards = document.querySelectorAll('.project-card[data-url]');
    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            const url = this.getAttribute('data-url');
            if (url) {
                window.open(url, '_blank', 'noopener,noreferrer');
            }
        });
        
        // Add keyboard support for accessibility
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'link');
        const cardTitle = card.querySelector('h3')?.textContent || 'Project';
        card.setAttribute('aria-label', `View project: ${cardTitle}`);
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const url = this.getAttribute('data-url');
                if (url) {
                    window.open(url, '_blank', 'noopener,noreferrer');
                }
            }
        });
    });
    
    // ============================================
    // Header Background on Scroll
    // ============================================
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                header.classList.add('shadow-lg');
            } else {
                header.classList.remove('shadow-lg');
            }
        });
    }
    
    // ============================================
    // Add Active State to Navigation Links on Scroll
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(document.querySelectorAll('.nav-link'));
    
    function highlightNavigation() {
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksArray.forEach(link => {
                    link.classList.remove('text-red-500', 'font-semibold');
                    link.classList.add('text-gray-300');
                    
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.remove('text-gray-300');
                        link.classList.add('text-red-500', 'font-semibold');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Call once on load
    
    // ============================================
    // Update Footer Year
    // ============================================
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // ============================================
    // Console Welcome Message
    // ============================================
    console.log('%c👋 Welcome to Nathish Mohan\'s Portfolio!', 'color: #ef4444; font-size: 16px; font-weight: bold;');
    console.log('%cBuilt with HTML, Tailwind CSS, and JavaScript', 'color: #9ca3af; font-size: 12px;');
    
});
