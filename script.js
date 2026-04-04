// script.js - Interatividade moderna com foco na identidade visual
document.addEventListener('DOMContentLoaded', () => {
    // Menu Mobile
    const hamburger = document.querySelector('.menu-hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-gem');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-gem');
            }
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-gem');
                }
            });
        });
    }

    // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });
    reveals.forEach(el => observer.observe(el));

    // Smooth scroll com offset para header fixo
    const headerOffset = document.querySelector('.glass-header')?.offsetHeight || 80;
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#" || !targetId) return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const elementPos = targetElement.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({ top: elementPos - headerOffset + 12, behavior: 'smooth' });
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const icon = hamburger?.querySelector('i');
                    if (icon && icon.classList.contains('fa-times')) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-gem');
                    }
                }
            }
        });
    });

    // Atualizar links do WhatsApp
    const whatsappNumber = "5586999999999";
    const defaultMsg = "Olá, vim pelo site e gostaria de solicitar um orçamento exclusivo!";
    const encodedMsg = encodeURIComponent(defaultMsg);
    const baseLink = `https://wa.me/${whatsappNumber}?text=${encodedMsg}`;
    document.querySelectorAll('a[href*="wa.me"]').forEach(btn => {
        if (!btn.getAttribute('href').includes('text=')) {
            btn.setAttribute('href', baseLink);
        }
    });

    // Parallax sutil no hero
    window.addEventListener('scroll', () => {
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            const scrolled = window.pageYOffset;
            heroBg.style.transform = `scale(1.02) translateY(${scrolled * 0.05}px)`;
        }
    });
});