// ===== Barbería María - JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    // Número de WhatsApp (formato internacional sin +, espacios ni guiones)
    const PHONE_NUMBER = '15028218893';
    const DEFAULT_MESSAGE = 'Hola María, quiero agendar una cita 💈';

    // ===== Smooth scroll para enlaces internos =====
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Header con sombra al hacer scroll =====
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
    });

    // ===== Animación de aparición de secciones al scroll =====
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .about-card, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===== Manejo de enlaces de WhatsApp (por si se necesita personalizar) =====
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', (e) => {
            // Si el mensaje está vacío, agregar el mensaje por defecto
            const href = link.getAttribute('href');
            if (!href.includes('?text=')) {
                e.preventDefault();
                window.open(
                    `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`,
                    '_blank'
                );
            }
        });
    });

    // ===== Detectar clics en botón de llamar (para analytics opcional) =====
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', () => {
            console.log('📞 Iniciando llamada...');
        });
    });

    // ===== Año dinámico en el footer =====
    const footerCopy = document.querySelector('.footer-copy');
    if (footerCopy) {
        const currentYear = new Date().getFullYear();
        footerCopy.textContent = `© ${currentYear} Barbería María. Todos los derechos reservados.`;
    }

    // ===== Efecto parallax suave en hero (opcional) =====
    const heroEmoji = document.querySelector('.hero-emoji');
    if (heroEmoji && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled < 800) {
                heroEmoji.style.transform = `translateY(${scrolled * 0.15}px)`;
            }
        });
    }

    console.log('💈 Barbería María - Página cargada correctamente');
});