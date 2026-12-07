const menuButton = document.querySelector('#menu-button');
const primaryNav = document.querySelector('#primary-nav');

menuButton.addEventListener('click', () => {
    primaryNav.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', primaryNav.classList.contains('show'));
});



const lastModified = document.querySelector('#last-modified');
const currentYear = document.querySelector('#current-year');

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}