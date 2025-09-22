window.addEventListener('DOMContentLoaded', () => {
    /* ========= NAVBAR SHRINK ========= */
    const navbarCollapsible = document.querySelector('#mainNav');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navCollapse = document.getElementById('navbarResponsive');

    const navbarShrink = () => {
        if (!navbarCollapsible) return;
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };
    navbarShrink();
    document.addEventListener('scroll', navbarShrink);

    /* ========= SCROLLSPY ========= */
    if (navbarCollapsible) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    }

    /* ========= BOOTSTRAP COLLAPSE INSTANCE ========= */
    const bsCollapse = navCollapse ? new bootstrap.Collapse(navCollapse, { toggle: false }) : null;

    /* ========= CERRAR NAV EN MÓVIL SOLO CUANDO TOCAS ENLACES (NO CARET) ========= */
    // - Enlaces principales del nav (anchors) que NO sean toggles ni caret.
    // - Ítems del dropdown.
    document.querySelectorAll(
        '#navbarResponsive a.nav-link:not(.dropdown-toggle):not(.split-toggle), #navbarResponsive .dropdown-item'
    ).forEach(el => {
        el.addEventListener('click', () => {
            // Solo cerrar si estamos en móvil (toggler visible)
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none' && bsCollapse) {
                bsCollapse.hide();
            }
        });
    });

    document.querySelectorAll('.nav-item.dropdown > a.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            // En escritorio, ir al href (no abrir dropdown aquí)
            if (window.innerWidth >= 992) {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    // navegación a ancla sin recargar
                    e.preventDefault();
                    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                }
            }
            // En móvil no hacemos nada; el caret (botón .split-toggle) abre/cierra el dropdown
        });
    });

    /* ========= MODAL DE IMÁGENES (tu lógica original) ========= */
    document.querySelectorAll('.img-clickable').forEach(img => {
        img.addEventListener('click', () => {
            const modalImg = document.getElementById('modalImage');
            const modalCap = document.getElementById('modalCaption');
            if (modalImg) modalImg.src = img.src;
            if (modalCap) modalCap.textContent = img.alt || '';
            const modal = document.getElementById('imageModal');
            if (modal) new bootstrap.Modal(modal).show();
        });
    });
});