const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const opened = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.setAttribute('aria-label', opened ? 'Cerrar menú' : 'Abrir menú');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

const filterButtons = document.querySelectorAll('.filter-button');
const productCards = document.querySelectorAll('.product-card');
function filterProducts(category) {
  productCards.forEach(card => {
    card.hidden = category !== 'Todos' && card.dataset.category !== category;
  });
  filterButtons.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
filterButtons.forEach(button => button.addEventListener('click', () => filterProducts(button.dataset.filter)));
document.querySelectorAll('[data-category-link]').forEach(link => {
  link.addEventListener('click', () => filterProducts(link.dataset.categoryLink));
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
