// Menú de navegación para móviles
const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');

botonMenu.addEventListener('click', () => {
    const menuAbierto = menu.classList.toggle('open');

    botonMenu.setAttribute('aria-expanded', menuAbierto);
    botonMenu.setAttribute(
        'aria-label',
        menuAbierto ? 'Cerrar menú' : 'Abrir menú'
    );
    botonMenu.textContent = menuAbierto ? '×' : '☰';
});

// Cierra el menú al seleccionar una sección
menu.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
        menu.classList.remove('open');
        botonMenu.setAttribute('aria-expanded', 'false');
        botonMenu.setAttribute('aria-label', 'Abrir menú');
        botonMenu.textContent = '☰';
    });
});

// Actualiza automáticamente el año del pie de página
document.querySelector('#year').textContent = new Date().getFullYear();

// Muestra los elementos cuando entran en pantalla
const observador = new IntersectionObserver((elementos) => {
    elementos.forEach((elemento) => {
        if (elemento.isIntersecting) {
            elemento.target.classList.add('visible');
            observador.unobserve(elemento.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll('.reveal').forEach((elemento) => {
    observador.observe(elemento);
});
