
/* ==========================================
   NEXORA | TECH & GAMING
   Sistema de navegación y filtros
========================================== */

// ELEMENTOS DEL MENÚ
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

// ABRIR Y CERRAR EL MENÚ MÓVIL
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú' : 'Abrir menú'
    );
  });
}

// CERRAR EL MENÚ AL SELECCIONAR UNA OPCIÓN
if (nav && menuButton) {
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');

      menuButton.setAttribute(
        'aria-expanded',
        'false'
      );

      menuButton.setAttribute(
        'aria-label',
        'Abrir menú'
      );
    });
  });
}

// SISTEMA DE FILTROS DEL CATÁLOGO
const filterButtons = document.querySelectorAll('.filter');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    // Quitar estado activo de todos los botones
    filterButtons.forEach(filter => {
      filter.classList.remove('active');
    });

    // Activar el filtro seleccionado
    button.classList.add('active');

    // Obtener categoría seleccionada
    const category = button.dataset.filter;

    // Mostrar u ocultar productos
    productCards.forEach(card => {

      const productCategory = card.dataset.category;

      if (
        category === 'todos' ||
        category === productCategory
      ) {
        card.hidden = false;
      } else {
        card.hidden = true;
      }

    });

  });

});

// AÑO AUTOMÁTICO DEL FOOTER
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// NEXORA TECH & GAMING
// Los enlaces de afiliado se añadirán cuando
// la cuenta de Amazon Associates esté aprobada.
