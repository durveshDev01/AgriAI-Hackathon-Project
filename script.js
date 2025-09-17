// For Claude: script.js

// Animated Background with Floating Nodes
class AnimatedBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.particleCount = 60; // Reduced from 80
        this.connectionDistance = 100; // Reduced from 120
        this.mousePosition = { x: null, y: null };
        this.animationId = null;
        this.lastUpdate = 0;
        this.updateInterval = 1000 / 30; // 30 FPS instead of 60 FPS
        
        this.init();
    }
    
    init() {
        // Create canvas
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        
        this.ctx = this.canvas.getContext('2d');
        
        // Replace the background canvas div
        const bgDiv = document.getElementById('background-canvas');
        if (bgDiv) {
            bgDiv.parentNode.replaceChild(this.canvas, bgDiv);
        }
        
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 3 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    bindEvents() {
        // Store event handlers for proper cleanup
        this.resizeHandler = () => this.resize();
        this.mouseMoveHandler = (e) => {
            this.mousePosition.x = e.clientX;
            this.mousePosition.y = e.clientY;
        };
        this.mouseLeaveHandler = () => {
            this.mousePosition.x = null;
            this.mousePosition.y = null;
        };
        
        window.addEventListener('resize', this.resizeHandler);
        document.addEventListener('mousemove', this.mouseMoveHandler);
        document.addEventListener('mouseleave', this.mouseLeaveHandler);
    }
    
    animate() {
        const now = performance.now();
        
        // Throttle animation to reduce distraction
        if (now - this.lastUpdate < this.updateInterval) {
            this.animationId = requestAnimationFrame(() => this.animate());
            return;
        }
        
        this.lastUpdate = now;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update particles with slower movement
        this.particles.forEach(particle => {
            // Move particle (reduced speed)
            particle.x += particle.vx * 0.7;
            particle.y += particle.vy * 0.7;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -1;
            }
            
            // Keep particles within bounds
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
        });
        
        // Draw connections with reduced opacity
        this.drawConnections();
        
        // Draw particles with reduced opacity
        this.drawParticles();
        
        // Draw mouse connections (only when mouse is moving)
        if (this.mousePosition.x && this.mousePosition.y) {
            this.drawMouseConnections();
        }
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(102, 187, 106, ${particle.opacity * 0.6})`; // Reduced opacity
            this.ctx.fill();
            
            // Add subtle glow effect
            this.ctx.shadowColor = '#66bb6a';
            this.ctx.shadowBlur = 6; // Reduced from 10
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.connectionDistance) {
                    const opacity = (1 - distance / this.connectionDistance) * 0.15; // Reduced from 0.3
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.strokeStyle = `rgba(76, 175, 80, ${opacity})`;
                    this.ctx.lineWidth = 0.8; // Reduced from 1
                    this.ctx.stroke();
                }
            }
        }
    }
    
    drawMouseConnections() {
        if (!this.mousePosition.x || !this.mousePosition.y) return;
        
        this.particles.forEach(particle => {
            const dx = this.mousePosition.x - particle.x;
            const dy = this.mousePosition.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) { // Reduced from 150
                const opacity = (1 - distance / 120) * 0.4; // Reduced from 0.6
                this.ctx.beginPath();
                this.ctx.moveTo(particle.x, particle.y);
                this.ctx.lineTo(this.mousePosition.x, this.mousePosition.y);
                this.ctx.strokeStyle = `rgba(102, 187, 106, ${opacity})`;
                this.ctx.lineWidth = 1.5; // Reduced from 2
                this.ctx.stroke();
            }
        });
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        // Remove event listeners
        window.removeEventListener('resize', this.resizeHandler);
        document.removeEventListener('mousemove', this.mouseMoveHandler);
        document.removeEventListener('mouseleave', this.mouseLeaveHandler);
        
        // Clear canvas
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Scroll Animation Controller
class ScrollAnimations {
    constructor() {
        this.elements = [];
        this.init();
    }
    
    init() {
        // Get all sections that need animation
        this.elements = document.querySelectorAll('section, .header, .navbar');
        
        // Create intersection observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all elements
        this.elements.forEach(element => {
            this.observer.observe(element);
        });
        
        // Add scroll-based animations
        this.bindScrollEvents();
    }
    
    bindScrollEvents() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    handleScroll() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax effect for hero section
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.style.transform = `translateY(${rate * 0.3}px)`;
        }
        
        // Header background opacity based on scroll
        const header = document.querySelector('.header');
        if (header) {
            const opacity = Math.min(scrolled / 200, 0.95);
            header.style.background = `rgba(15, 32, 39, ${opacity})`;
        }
        
        // Animate elements based on scroll position
        this.elements.forEach(element => {
            const elementTop = element.offsetTop;
            const elementHeight = element.offsetHeight;
            const windowHeight = window.innerHeight;
            const scrollTop = window.pageYOffset;
            
            if (scrollTop > elementTop - windowHeight + elementHeight / 4) {
                element.classList.add('fade-in');
            }
        });
    }
}

// Interactive Elements Controller
class InteractiveElements {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupLogoAnimations();
        this.setupNavAnimations();
        this.setupCardAnimations();
        this.setupSmoothScroll();
    }
    
    setupLogoAnimations() {
        const logoCircles = document.querySelectorAll('.logo-circle');
        
        logoCircles.forEach((circle, index) => {
            circle.addEventListener('mouseenter', () => {
                // Stagger animation for other circles
                logoCircles.forEach((otherCircle, otherIndex) => {
                    if (otherIndex !== index) {
                        setTimeout(() => {
                            otherCircle.style.transform = 'scale(0.9) rotate(-3deg)';
                        }, otherIndex * 100);
                    }
                });
            });
            
            circle.addEventListener('mouseleave', () => {
                logoCircles.forEach(otherCircle => {
                    otherCircle.style.transform = '';
                });
            });
        });
    }
    
    setupNavAnimations() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));
                // Add active class to clicked link
                link.classList.add('active');
                
                // Ripple effect
                this.createRipple(e, link);
            });
        });
    }
    
    setupCardAnimations() {
        const cards = document.querySelectorAll('.tech-item, .feature-item, .stat-item');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
            
            // Add click animation
            card.addEventListener('click', () => {
                card.style.animation = 'pulse 0.5s ease-in-out';
                setTimeout(() => {
                    card.style.animation = '';
                }, 500);
            });
        });
    }
    
    setupSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    createRipple(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(102, 187, 106, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.pointerEvents = 'none';
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Performance Monitoring
class PerformanceMonitor {
    constructor() {
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 0;
        this.init();
    }
    
    init() {
        this.measureFPS();
        this.optimizeForDevice();
    }
    
    measureFPS() {
        const now = performance.now();
        this.frameCount++;
        
        if (now - this.lastTime >= 1000) {
            this.fps = Math.round(this.frameCount * 1000 / (now - this.lastTime));
            this.frameCount = 0;
            this.lastTime = now;
            
            // Adjust particle count based on FPS - but prevent infinite loops
            if (this.fps < 30 && window.animatedBg && window.animatedBg.particleCount > 20) {
                window.animatedBg.particleCount = Math.max(20, window.animatedBg.particleCount - 5);
                window.animatedBg.createParticles();
            } else if (this.fps > 50 && window.animatedBg && window.animatedBg.particleCount < 60) {
                window.animatedBg.particleCount = Math.min(60, window.animatedBg.particleCount + 3);
                window.animatedBg.createParticles();
            }
        }
        
        // Only continue if page is not being unloaded
        if (!window.isUnloading && window.animatedBg) {
            requestAnimationFrame(() => this.measureFPS());
        }
    }
    
    optimizeForDevice() {
        // Check if device prefers reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.body.classList.add('reduced-motion');
        }
        
        // Detect mobile devices and reduce particles further
        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
            if (window.animatedBg) {
                window.animatedBg.particleCount = 20; // Reduced from 30
                window.animatedBg.createParticles();
            }
        }
    }
}

// CSS Animation Keyframes (added dynamically)
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .reduced-motion * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
        
        .logo-circle {
            animation: float 6s ease-in-out infinite;
        }
        
        .logo-circle:nth-child(2) {
            animation-delay: -2s;
        }
        
        .logo-circle:nth-child(3) {
            animation-delay: -4s;
        }
    `;
    document.head.appendChild(style);
}

// Loading Screen
function showLoadingScreen() {
    const loader = document.createElement('div');
    loader.id = 'loading-screen';
    loader.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <h2>Loading AI-Driven Crop Health Diagnosis</h2>
            <p>Initializing advanced agricultural analytics...</p>
        </div>
    `;
    
    const loaderStyles = `
        #loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5530 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        }
        
        .loading-content {
            text-align: center;
            color: #e8f5e8;
        }
        
        .loading-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(76, 175, 80, 0.3);
            border-top: 3px solid #4caf50;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px auto;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .loading-content h2 {
            margin-bottom: 10px;
            font-size: 1.5rem;
            color: #66bb6a;
        }
        
        .loading-content p {
            color: #a5d6a7;
            font-size: 1rem;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = loaderStyles;
    document.head.appendChild(styleSheet);
    document.body.appendChild(loader);
    
    // Remove loading screen after everything is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
                styleSheet.remove();
            }, 500);
        }, 1000);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Prevent multiple initializations
    if (window.isInitialized) {
        return;
    }
    window.isInitialized = true;
    
    // Show loading screen
    showLoadingScreen();
    
    // Add animation styles
    addAnimationStyles();
    
    // Initialize all controllers with error handling
    try {
        window.animatedBg = new AnimatedBackground();
        window.scrollAnimations = new ScrollAnimations();
        window.interactiveElements = new InteractiveElements();
        window.performanceMonitor = new PerformanceMonitor();
    } catch (error) {
        console.warn('Error initializing components:', error);
    }
    
    // Add some delay to show the loading animation
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.animatedBg) {
        window.animatedBg.destroy();
    }
    // Clear the initialization flag
    window.isInitialized = false;
});

// Prevent page refresh loops
window.addEventListener('error', (e) => {
    console.warn('JavaScript error caught:', e.error);
    // Don't let errors cause page refresh
    e.preventDefault();
});

// Add page visibility handling to pause animations when not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.animatedBg) {
        // Pause animation when page is not visible
        if (window.animatedBg.animationId) {
            cancelAnimationFrame(window.animatedBg.animationId);
            window.animatedBg.animationId = null;
        }
    } else if (!document.hidden && window.animatedBg && !window.animatedBg.animationId) {
        // Resume animation when page becomes visible
        window.animatedBg.animate();
    }
});