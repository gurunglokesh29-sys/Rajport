// Enhanced Professional Portfolio JavaScript with New Animations

// Loading Screen Animation
(function() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    function hideLoadingScreen() {
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1500); // Show loading for 1.5 seconds
        }
    }
    
    // Hide loading screen when everything is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hideLoadingScreen);
    } else {
        hideLoadingScreen();
    }
    
    window.addEventListener('load', hideLoadingScreen);
})();

// Animated Particles System
(function() {
    const particlesContainer = document.getElementById('animatedParticles');
    if (!particlesContainer) return;
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        
        // Random animation duration
        const duration = Math.random() * 3 + 5; // 5-8 seconds
        particle.style.animationDuration = duration + 's';
        
        // Random delay
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        particlesContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, (duration + 2) * 1000);
    }
    
    // Create particles continuously
    setInterval(createParticle, 800);
    
    // Create initial batch
    for (let i = 0; i < 10; i++) {
        setTimeout(createParticle, i * 200);
    }
})();

// Magnetic Cursor Effect
(function() {
    const cursor = document.getElementById('magneticCursor');
    const magneticElements = document.querySelectorAll('.magnetic-element');
    
    if (!cursor) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    // Show cursor when moving
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.classList.add('active');
        
        // Update CSS custom properties for magnetic effect
        document.documentElement.style.setProperty('--cursor-x', mouseX + 'px');
        document.documentElement.style.setProperty('--cursor-y', mouseY + 'px');
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
    });
    
    // Smooth cursor movement
    function animateCursor() {
        const diffX = mouseX - cursorX;
        const diffY = mouseY - cursorY;
        
        cursorX += diffX * 0.1;
        cursorY += diffY * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Magnetic effect for elements
    magneticElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            cursor.classList.add('hover');
            e.target.style.transition = 'transform 0.3s ease';
        });
        
        element.addEventListener('mouseleave', (e) => {
            cursor.classList.remove('hover');
            e.target.style.transform = '';
            e.target.style.transition = '';
        });
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const moveX = x * 0.1;
            const moveY = y * 0.1;
            
            element.style.setProperty('--mouse-x', moveX + 'px');
            element.style.setProperty('--mouse-y', moveY + 'px');
            element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
})();

// Enhanced Typing Animation for Hero Title
(function() {
    const heroTitle = document.getElementById('heroTitle');
    if (!heroTitle) return;
    
    const text = "Hi, I'm Raj Kumar Shrestha";
    const highlightText = "Raj Kumar Shrestha";
    
    function startTypingAnimation() {
        heroTitle.innerHTML = '';
        heroTitle.style.borderRight = '3px solid #fbbf24';
        
        let index = 0;
        const typingSpeed = 100;
        
        function typeChar() {
            if (index < text.length) {
                const char = text.charAt(index);
                if (index === text.indexOf(highlightText)) {
                    // Start highlight span
                    heroTitle.innerHTML += '<span class="highlight">';
                }
                
                heroTitle.innerHTML += char;
                
                if (index === text.indexOf(highlightText) + highlightText.length - 1) {
                    // Close highlight span
                    heroTitle.innerHTML += '</span>';
                }
                
                index++;
                setTimeout(typeChar, typingSpeed);
            } else {
                // Stop cursor blinking after typing is complete
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        }
        
        setTimeout(typeChar, 2000); // Start typing after loading screen
    }
    
    startTypingAnimation();
})();
(function() {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = saved ? saved === 'dark' : prefersDark;
    
    if (initialDark) {
        document.documentElement.classList.add('is-dark-init');
        document.body.classList.add('dark');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.querySelector('.theme-toggle');
        const setIcon = () => { 
            if (btn) {
                btn.innerHTML = document.body.classList.contains('dark') ? 
                    '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            }
        };
        
        setIcon();
        
        if (btn) {
            btn.addEventListener('click', () => {
                document.body.classList.toggle('dark');
                localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
                setIcon();
                
                // Add theme transition effect
                btn.style.transform = 'rotate(360deg) scale(1.2)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 300);
            });
        }
    });
})();

// Enhanced Mobile Navigation
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Enhanced hamburger animation
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (hamburger.classList.contains('active')) {
                    bar.style.transform = index === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                                          index === 1 ? 'opacity(0)' :
                                          'rotate(-45deg) translate(7px, -6px)';
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                const bars = hamburger.querySelectorAll('.bar');
                bars.forEach(bar => { 
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            }
        });
    });
});

// Enhanced Smooth Scrolling with offset
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Enhanced Navbar with scroll effects
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Active Navigation Link Highlighting with improved logic
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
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

// Enhanced Skill Progress Bars Animation
(function() {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillItems = entry.target.querySelectorAll('.skill-item');
                skillItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                        
                        // Animate progress bar
                        const progress = item.querySelector('.skill-progress');
                        const percentage = item.querySelector('.skill-percentage');
                        const skillLevel = item.style.getPropertyValue('--skill-level');
                        
                        if (progress && skillLevel) {
                            setTimeout(() => {
                                progress.style.width = skillLevel;
                            }, 300);
                        }
                        
                        // Animate percentage counter
                        if (percentage) {
                            const targetPercent = parseInt(skillLevel);
                            let currentPercent = 0;
                            const increment = targetPercent / 50; // 50 frames
                            
                            const countTimer = setInterval(() => {
                                currentPercent += increment;
                                if (currentPercent >= targetPercent) {
                                    percentage.textContent = targetPercent + '%';
                                    clearInterval(countTimer);
                                } else {
                                    percentage.textContent = Math.floor(currentPercent) + '%';
                                }
                            }, 30);
                        }
                    }, index * 150);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }
})();

// Text Reveal Animation
(function() {
    function splitText(element) {
        const text = element.textContent;
        const chars = text.split('');
        element.innerHTML = '';
        
        chars.forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            span.style.opacity = '0';
            span.style.transform = 'translateY(50px) rotateX(90deg)';
            span.style.transition = `all 0.6s ease ${index * 0.05}s`;
            element.appendChild(span);
        });
        
        return element.querySelectorAll('span');
    }
    
    const textRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const chars = entry.target.querySelectorAll('span');
                if (chars.length === 0) {
                    const newChars = splitText(entry.target);
                    setTimeout(() => {
                        newChars.forEach(char => {
                            char.style.opacity = '1';
                            char.style.transform = 'translateY(0) rotateX(0deg)';
                        });
                    }, 200);
                } else {
                    chars.forEach(char => {
                        char.style.opacity = '1';
                        char.style.transform = 'translateY(0) rotateX(0deg)';
                    });
                }
                textRevealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    // Apply to section titles (except hero)
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        textRevealObserver.observe(title);
    });
})();

// Enhanced Project Card Flip Animation
(function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
        
        // Enhanced 3D effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                translateY(-20px) 
                scale3d(1.03, 1.03, 1.03)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

// Enhanced Parallax Scrolling
(function() {
    const parallaxElements = [
        { element: document.querySelector('.hero'), speed: 0.5 },
        { element: document.querySelector('.floating-shapes'), speed: 0.3 },
        { element: document.querySelector('.animated-particles'), speed: 0.2 }
    ];
    
    function updateParallax() {
        const scrollTop = window.pageYOffset;
        
        parallaxElements.forEach(({ element, speed }) => {
            if (element) {
                const yPos = -(scrollTop * speed);
                element.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
    
    window.addEventListener('scroll', throttle(updateParallax, 16));
})();

// Enhanced Form Validation with Animation
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');
        
        // Add real-time validation
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
        });
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const formData = new FormData(contactForm);
            
            // Validate all fields
            inputs.forEach(input => {
                if (!validateField({ target: input })) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                showNotification('Please fill in all fields correctly.', 'error');
                return;
            }
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Simulate form submission with loading animation
            setTimeout(() => {
                showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 2000);
        });
    }
    
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        let isValid = true;
        
        // Remove existing error
        clearError(e);
        
        if (!value) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        }
        
        return isValid;
    }
    
    function clearError(e) {
        const field = e.target;
        const errorMsg = field.parentNode.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
        field.style.borderColor = '';
    }
    
    function showFieldError(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #e53e3e;
            font-size: 0.875rem;
            margin-top: 0.5rem;
            font-weight: 500;
        `;
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#e53e3e';
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});

// Enhanced Scroll Progress Indicator
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
        z-index: 9999;
        transition: width 0.1s ease;
        box-shadow: 0 2px 10px rgba(102, 126, 234, 0.3);
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
        progressBar.style.width = scrollPercent + '%';
    });
});

// Enhanced Floating Back to Top Button
document.addEventListener('DOMContentLoaded', () => {
    const fab = document.createElement('button');
    fab.innerHTML = '<i class="fas fa-arrow-up"></i>';
    fab.setAttribute('aria-label', 'Back to top');
    fab.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        border: none;
        cursor: pointer;
        font-size: 1.3rem;
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        transition: all 0.3s ease;
        z-index: 1000;
        opacity: 0;
        transform: translateY(100px);
    `;
    
    fab.addEventListener('click', () => {
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
        
        // Add click animation
        fab.style.transform = 'translateY(0) scale(0.9)';
        setTimeout(() => {
            fab.style.transform = 'translateY(0) scale(1)';
        }, 150);
    });
    
    fab.addEventListener('mouseenter', () => {
        fab.style.transform = 'translateY(0) scale(1.1)';
        fab.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
    });
    
    fab.addEventListener('mouseleave', () => {
        fab.style.transform = 'translateY(0) scale(1)';
        fab.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
    });
    
    document.body.appendChild(fab);
    
    // Show/hide with improved logic
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        
        if (window.pageYOffset > 500) {
            fab.style.opacity = '1';
            fab.style.transform = 'translateY(0)';
        } else {
            fab.style.opacity = '0';
            fab.style.transform = 'translateY(100px)';
        }
        
        // Hide during scroll for cleaner UX
        fab.style.pointerEvents = 'none';
        scrollTimeout = setTimeout(() => {
            fab.style.pointerEvents = 'auto';
        }, 150);
    });
});

// Enhanced Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add staggered animation for child elements
                const children = entry.target.querySelectorAll('.skill-item, .project-card, .stat, .timeline-item');
                children.forEach((child, index) => {
                    child.style.opacity = '0';
                    child.style.transform = 'translateY(30px) scale(0.9)';
                    child.style.transition = 'all 0.6s ease';
                    
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0) scale(1)';
                    }, index * 150 + 200);
                });
                
                // Special animations for specific sections
                if (entry.target.classList.contains('skills')) {
                    animateSkillBars(entry.target);
                }
                
                if (entry.target.classList.contains('about')) {
                    animateCounters(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Skill bars animation
    function animateSkillBars(skillsSection) {
        const skillItems = skillsSection.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-50px) rotateY(90deg)';
            item.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0) rotateY(0deg)';
                
                // Add bounce effect
                setTimeout(() => {
                    item.style.transform = 'translateX(0) rotateY(0deg) scale(1.05)';
                    setTimeout(() => {
                        item.style.transform = 'translateX(0) rotateY(0deg) scale(1)';
                    }, 200);
                }, 100);
            }, index * 100);
        });
    }
    
    // Counter animation
    function animateCounters(aboutSection) {
        const counters = aboutSection.querySelectorAll('.stat h3');
        counters.forEach((counter, index) => {
            const target = parseInt(counter.textContent);
            let current = 0;
            const increment = target / 60; // 60 frames for smooth animation
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + '+';
                }
            }, 33); // ~30fps
        });
    }
});

// Enhanced scroll effects with parallax
window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.3;
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    // Parallax for particles
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const speed = (index % 3 + 1) * 0.1;
        particle.style.transform += ` translateY(${scrolled * speed}px)`;
    });
    
    // Update navigation active states with smooth transitions
    updateActiveNavigation();
}, 16));

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Enhanced Counter Animation
document.addEventListener('DOMContentLoaded', () => {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat h3');
                counters.forEach(counter => {
                    animateCounter(counter);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        counterObserver.observe(aboutStats);
    }
    
    function animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }
});

// Enhanced Skill Item Interactions
document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                border-radius: 50%;
                background: rgba(102, 126, 234, 0.3);
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 0;
            `;
            
            item.style.position = 'relative';
            item.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Enhanced Project Card 3D Effect
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                translateY(-15px) 
                scale3d(1.02, 1.02, 1.02)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const colors = {
        success: '#48bb78',
        error: '#f56565',
        info: '#4299e1',
        warning: '#ed8936'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 600;
        transform: translateX(400px);
        transition: all 0.3s ease;
        max-width: 300px;
        font-size: 0.9rem;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Enhanced Console Message
console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║  🚀 Enhanced BCA Portfolio - Professional Edition 🚀         ║
║                                                              ║
║  ✨ New Features:                                            ║
║  • Modern animations and micro-interactions                  ║
║  • Enhanced dark/light mode with smooth transitions         ║
║  • Professional design patterns for each section            ║
║  • Interactive form validation and notifications            ║
║  • 3D hover effects and smooth scrolling                    ║
║  • Responsive design optimized for all devices              ║
║                                                              ║
║  🎨 Design: Modern gradients, shadows, and typography       ║
║  💻 Tech: HTML5, CSS3, Vanilla JavaScript                   ║
║  ⭐ Performance: Optimized animations and interactions       ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
`);

// Easter Egg - Enhanced Konami Code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Enhanced easter egg effect
        document.body.style.animation = 'rainbow 3s ease-in-out';
        showNotification('🎉 Konami Code activated! Developer mode enabled!', 'success');
        
        // Add rainbow animation
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                25% { filter: hue-rotate(90deg); }
                50% { filter: hue-rotate(180deg); }
                75% { filter: hue-rotate(270deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);
        
        setTimeout(() => {
            document.body.style.animation = '';
            rainbowStyle.remove();
        }, 3000);
        
        console.log('🎉 Developer mode activated! You found the secret!');
    }
});

// Performance optimization - Debounce scroll events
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

// Apply debounce to scroll events for better performance
window.addEventListener('scroll', debounce(() => {
    // Scroll-based animations can be added here
}, 16));