/* ================================================
   LEARN PYTHON - SCRIPTS PRINCIPAUX
   Navigation, animations, interactivité
   ================================================ */

// ========== CONFIGURATION ==========
const CONFIG = {
    scrollOffset: 70,
    animationThreshold: 0.1,
    headerScrollThreshold: 50
};

// ========== DOM ELEMENTS ==========
const DOM = {
    header: document.getElementById('header'),
    navMenu: document.getElementById('nav-menu'),
    navToggle: document.getElementById('nav-toggle'),
    navClose: document.getElementById('nav-close'),
    navLinks: document.querySelectorAll('.nav__link'),
    sections: document.querySelectorAll('section[id]'),
    animatedElements: document.querySelectorAll('[data-aos]'),
    progressBar: document.querySelector('.progress-bar__fill'),
    sidebarLinks: document.querySelectorAll('.course-sidebar__link')
};

// ========== MOBILE NAVIGATION ==========
const MobileNav = {
    init() {
        if (DOM.navToggle) {
            DOM.navToggle.addEventListener('click', () => this.open());
        }
        
        if (DOM.navClose) {
            DOM.navClose.addEventListener('click', () => this.close());
        }
        
        // Fermer le menu lors du clic sur un lien
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });
        
        // Fermer le menu lors du clic à l'extérieur
        document.addEventListener('click', (e) => {
            if (DOM.navMenu && DOM.navMenu.classList.contains('show-menu')) {
                if (!DOM.navMenu.contains(e.target) && !DOM.navToggle.contains(e.target)) {
                    this.close();
                }
            }
        });
        
        // Fermer le menu avec Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && DOM.navMenu.classList.contains('show-menu')) {
                this.close();
            }
        });
    },
    
    open() {
        if (DOM.navMenu) {
            DOM.navMenu.classList.add('show-menu');
            document.body.style.overflow = 'hidden';
        }
    },
    
    close() {
        if (DOM.navMenu) {
            DOM.navMenu.classList.remove('show-menu');
            document.body.style.overflow = '';
        }
    }
};

// ========== HEADER SCROLL EFFECT ==========
const HeaderScroll = {
    init() {
        this.handleScroll();
        window.addEventListener('scroll', () => this.handleScroll());
    },
    
    handleScroll() {
        if (DOM.header) {
            if (window.scrollY > CONFIG.headerScrollThreshold) {
                DOM.header.classList.add('scrolled');
            } else {
                DOM.header.classList.remove('scrolled');
            }
        }
    }
};

// ========== SMOOTH SCROLL ==========
const SmoothScroll = {
    init() {
        // Gestion des liens d'ancrage
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                // Ignorer si c'est juste "#"
                if (href === '#') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    this.scrollTo(target);
                }
            });
        });
    },
    
    scrollTo(element) {
        const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - CONFIG.scrollOffset;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
};

// ========== ACTIVE SECTION HIGHLIGHT ==========
const ActiveSection = {
    init() {
        this.handleScroll();
        window.addEventListener('scroll', () => this.handleScroll());
    },
    
    handleScroll() {
        const scrollY = window.pageYOffset;
        
        DOM.sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                DOM.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

// ========== SCROLL ANIMATIONS (AOS-like) ==========
const ScrollAnimations = {
    observer: null,
    
    init() {
        // Créer l'observer
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: CONFIG.animationThreshold,
                rootMargin: '0px 0px -50px 0px'
            }
        );
        
        // Observer tous les éléments avec data-aos
        DOM.animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    },
    
    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ajouter le délai si spécifié
                const delay = entry.target.dataset.aosDelay || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                
                // Optionnel: ne pas ré-animer
                // this.observer.unobserve(entry.target);
            }
        });
    }
};

// ========== PROGRESS BAR (Course Pages) ==========
const ProgressBar = {
    init() {
        if (DOM.progressBar) {
            this.update();
            window.addEventListener('scroll', () => this.update());
        }
    },
    
    update() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        
        DOM.progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
};

// ========== SIDEBAR NAVIGATION (Course Pages) ==========
const SidebarNav = {
    chapters: null,
    
    init() {
        if (DOM.sidebarLinks.length === 0) return;
        
        this.chapters = document.querySelectorAll('.chapter');
        
        if (this.chapters.length > 0) {
            this.handleScroll();
            window.addEventListener('scroll', () => this.handleScroll());
        }
    },
    
    handleScroll() {
        const scrollY = window.pageYOffset;
        
        this.chapters.forEach(chapter => {
            const chapterHeight = chapter.offsetHeight;
            const chapterTop = chapter.offsetTop - 150;
            const chapterId = chapter.getAttribute('id');
            
            if (scrollY > chapterTop && scrollY <= chapterTop + chapterHeight) {
                DOM.sidebarLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${chapterId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

// ========== CODE COPY FUNCTIONALITY ==========
const CodeCopy = {
    init() {
        document.querySelectorAll('.code-block__copy').forEach(btn => {
            btn.addEventListener('click', (e) => this.copy(e));
        });
    },
    
    copy(e) {
        const btn = e.target;
        const codeBlock = btn.closest('.code-block');
        const code = codeBlock.querySelector('pre').textContent;
        
        navigator.clipboard.writeText(code).then(() => {
            const originalText = btn.textContent;
            btn.textContent = 'Copié !';
            btn.style.color = 'var(--color-beginner)';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Erreur lors de la copie:', err);
        });
    }
};

// ========== TYPING EFFECT ==========
const TypingEffect = {
    init() {
        const typingElements = document.querySelectorAll('[data-typing]');
        
        typingElements.forEach(el => {
            const text = el.dataset.typing;
            const speed = parseInt(el.dataset.typingSpeed) || 50;
            
            this.type(el, text, speed);
        });
    },
    
    type(element, text, speed) {
        let i = 0;
        element.textContent = '';
        
        const interval = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(interval);
            }
        }, speed);
    }
};

// ========== PARTICLE EFFECT (Hero) ==========
const ParticleEffect = {
    canvas: null,
    ctx: null,
    particles: [],
    particleCount: 50,
    
    init() {
        const container = document.getElementById('particles');
        if (!container) return;
        
        // Créer le canvas
        this.canvas = document.createElement('canvas');
        this.canvas.style.cssText = 'position: absolute; inset: 0; pointer-events: none;';
        container.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    },
    
    resize() {
        if (!this.canvas) return;
        this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.canvas.height = this.canvas.parentElement.offsetHeight;
    },
    
    createParticles() {
        this.particles = [];
        
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    },
    
    animate() {
        if (!this.ctx) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Mise à jour position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Rebond sur les bords
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.speedX *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.speedY *= -1;
            }
            
            // Dessiner
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(55, 118, 171, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
};

// ========== LAZY LOADING IMAGES ==========
const LazyLoad = {
    init() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback pour les anciens navigateurs
            lazyImages.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
};

// ========== THEME TOGGLE (Optional) ==========
const ThemeToggle = {
    init() {
        const toggle = document.getElementById('theme-toggle');
        if (!toggle) return;
        
        // Charger le thème sauvegardé
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
        
        toggle.addEventListener('click', () => this.toggle());
    },
    
    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
};

// ========== ACCORDION (FAQ or Sections) ==========
const Accordion = {
    init() {
        const accordionHeaders = document.querySelectorAll('.accordion__header');
        
        accordionHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const item = header.parentElement;
                const isOpen = item.classList.contains('open');
                
                // Fermer tous les autres
                document.querySelectorAll('.accordion__item.open').forEach(openItem => {
                    if (openItem !== item) {
                        openItem.classList.remove('open');
                    }
                });
                
                // Toggle l'item courant
                item.classList.toggle('open', !isOpen);
            });
        });
    }
};

// ========== TABS (Course Content) ==========
const Tabs = {
    init() {
        const tabContainers = document.querySelectorAll('.tabs');
        
        tabContainers.forEach(container => {
            const tabs = container.querySelectorAll('.tab');
            const panels = container.querySelectorAll('.tab-panel');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const target = tab.dataset.tab;
                    
                    // Désactiver tous les onglets et panneaux
                    tabs.forEach(t => t.classList.remove('active'));
                    panels.forEach(p => p.classList.remove('active'));
                    
                    // Activer l'onglet et le panneau sélectionnés
                    tab.classList.add('active');
                    container.querySelector(`#${target}`).classList.add('active');
                });
            });
        });
    }
};

// ========== FORM VALIDATION (Contact) ==========
const FormValidation = {
    init() {
        const forms = document.querySelectorAll('form[data-validate]');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => this.validate(e, form));
        });
    },
    
    validate(e, form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                this.showError(input, 'Ce champ est requis');
            } else if (input.type === 'email' && !this.isValidEmail(input.value)) {
                isValid = false;
                this.showError(input, 'Email invalide');
            } else {
                this.clearError(input);
            }
        });
        
        if (!isValid) {
            e.preventDefault();
        }
    },
    
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    
    showError(input, message) {
        const errorEl = input.parentElement.querySelector('.error-message') || 
                       document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.textContent = message;
        
        if (!input.parentElement.querySelector('.error-message')) {
            input.parentElement.appendChild(errorEl);
        }
        
        input.classList.add('error');
    },
    
    clearError(input) {
        const errorEl = input.parentElement.querySelector('.error-message');
        if (errorEl) {
            errorEl.remove();
        }
        input.classList.remove('error');
    }
};

// ========== BACK TO TOP BUTTON ==========
const BackToTop = {
    btn: null,
    
    init() {
        this.btn = document.getElementById('back-to-top');
        if (!this.btn) return;
        
        this.handleScroll();
        window.addEventListener('scroll', () => this.handleScroll());
        
        this.btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    },
    
    handleScroll() {
        if (window.scrollY > 500) {
            this.btn.classList.add('visible');
        } else {
            this.btn.classList.remove('visible');
        }
    }
};

// ========== COUNTER ANIMATION ==========
const CounterAnimation = {
    init() {
        const counters = document.querySelectorAll('[data-counter]');
        
        if (!counters.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animate(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    },
    
    animate(element) {
        const target = parseInt(element.dataset.counter);
        const duration = parseInt(element.dataset.duration) || 2000;
        const start = 0;
        const startTime = performance.now();
        
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        };
        
        requestAnimationFrame(update);
    }
};

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    MobileNav.init();
    HeaderScroll.init();
    SmoothScroll.init();
    ActiveSection.init();
    ScrollAnimations.init();
    
    // Page-specific
    ProgressBar.init();
    SidebarNav.init();
    CodeCopy.init();
    
    // Effects
    ParticleEffect.init();
    LazyLoad.init();
    CounterAnimation.init();
    
    // Interactive components
    Accordion.init();
    Tabs.init();
    FormValidation.init();
    BackToTop.init();
    ThemeToggle.init();
    
    console.log('🐍 Learn Python - Site initialisé avec succès!');
});

// ========== UTILITY FUNCTIONS ==========

// Debounce function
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Get scroll percentage
function getScrollPercentage() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return (scrollTop / docHeight) * 100;
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Format number with separator
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
