// ES6 JavaScript for Landing Page

// Language Translations
const translations = {
    en: {
        nav_about: 'About Us',
        nav_features: 'Features',
        nav_contact: 'Contact',
        hero_title: 'Welcome to our company...',
        hero_description: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.',
        about_title: 'About Us',
        about_description: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.',
        news_title: 'Latest News',
        news_card_text: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.',
        read_more: 'Read',
        testimonials_title: 'Testimonials',
        testimonial_text: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.',
        testimonial_author: '- Lorem ipsum dolor',
        testimonial_position: 'Labore et dolore',
        contact_title: 'Contact Us',
        footer_social: 'Stay connected with',
        footer_copyright: '© 2020 Reserved by Company Name Limited.'
    },
    es: {
        nav_about: 'Sobre Nosotros',
        nav_features: 'Características',
        nav_contact: 'Contacto',
        hero_title: 'Bienvenido a nuestra empresa...',
        hero_description: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.',
        about_title: 'Sobre Nosotros',
        about_description: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.',
        news_title: 'Últimas Noticias',
        news_card_text: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.',
        read_more: 'Leer',
        testimonials_title: 'Testimonios',
        testimonial_text: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.',
        testimonial_author: '- Lorem ipsum dolor',
        testimonial_position: 'Labore et dolore',
        contact_title: 'Contáctenos',
        footer_social: 'Mantente conectado con',
        footer_copyright: '© 2020 Reservado por Nombre de la Empresa Limitada.'
    },
    fr: {
        nav_about: 'À Propos',
        nav_features: 'Fonctionnalités',
        nav_contact: 'Contact',
        hero_title: 'Bienvenue dans notre entreprise...',
        hero_description: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.',
        about_title: 'À Propos',
        about_description: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.',
        news_title: 'Dernières Nouvelles',
        news_card_text: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est.',
        read_more: 'Lire',
        testimonials_title: 'Témoignages',
        testimonial_text: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum.',
        testimonial_author: '- Lorem ipsum dolor',
        testimonial_position: 'Labore et dolore',
        contact_title: 'Nous Contacter',
        footer_social: 'Restez connecté avec',
        footer_copyright: '© 2020 Réservé par Nom de la Société Limitée.'
    }
};

// Language Switcher Class
class LanguageSwitcher {
    constructor() {
        this.currentLanguage = 'en';
        this.selector = document.getElementById('languageSelector');
        this.init();
    }

    init() {
        if (this.selector) {
            this.selector.addEventListener('change', (e) => {
                this.switchLanguage(e.target.value);
            });
        }
    }

    switchLanguage(lang) {
        this.currentLanguage = lang;
        const elements = document.querySelectorAll('[data-lang]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-lang');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else {
                    element.innerHTML = translations[lang][key];
                }
            }
        });
    }
}

// Hamburger Menu Class
class HamburgerMenu {
    constructor() {
        this.toggleBtn = document.getElementById('navbarToggle');
        this.navMenu = document.getElementById('navbarNav');
        this.isOpen = false;
        this.init();
    }

    init() {
        if (this.toggleBtn && this.navMenu) {
            this.toggleBtn.addEventListener('click', () => this.toggle());
            
            // Close menu when clicking on nav links
            const navLinks = this.navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (this.isOpen) {
                        this.close();
                    }
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (this.isOpen && 
                    !this.navMenu.contains(e.target) && 
                    !this.toggleBtn.contains(e.target)) {
                    this.close();
                }
            });
        }
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.navMenu.classList.add('show');
        this.toggleBtn.classList.add('active');
        this.isOpen = true;
    }

    close() {
        this.navMenu.classList.remove('show');
        this.toggleBtn.classList.remove('active');
        this.isOpen = false;
    }
}

// Smooth Scroll Class
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const offsetTop = target.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// Swiper Initialization Class
class SwiperSliders {
    constructor() {
        this.initNewsSwiper();
        this.initTestimonialsSwiper();
    }

    initNewsSwiper() {
        if (!document.querySelector('.newsSwiper')) return;

        const newsSwiper = new Swiper('.newsSwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: false,
            grabCursor: true,
            watchSlidesProgress: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                576: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                }
            }
        });

        console.log('News Swiper initialized:', newsSwiper);
        return newsSwiper;
    }

    initTestimonialsSwiper() {
        if (!document.querySelector('.testimonialsSwiper')) return;

        const testimonialsSwiper = new Swiper('.testimonialsSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });

        console.log('Testimonials Swiper initialized:', testimonialsSwiper);
        return testimonialsSwiper;
    }
}

// Scroll Animation Class
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            section.classList.add('fade-in');
            observer.observe(section);
        });
    }
}

// Header Scroll Effect Class
class HeaderScroll {
    constructor() {
        this.header = document.querySelector('.header');
        this.init();
    }

    init() {
        if (this.header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    this.header.classList.add('scrolled');
                } else {
                    this.header.classList.remove('scrolled');
                }
            });
        }
    }
}

// Initialize all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Language Switcher
    const languageSwitcher = new LanguageSwitcher();
    
    // Initialize Hamburger Menu
    const hamburgerMenu = new HamburgerMenu();
    
    // Initialize Smooth Scroll
    const smoothScroll = new SmoothScroll();
    
    // Initialize Swiper Sliders
    const swiperSliders = new SwiperSliders();
    
    // Initialize Scroll Animations
    const scrollAnimations = new ScrollAnimations();
    
    // Initialize Header Scroll Effect
    const headerScroll = new HeaderScroll();
    
    console.log('All components initialized successfully!');
});