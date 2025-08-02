document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const mainMenu = document.getElementById('main-menu');
    const contactInfo = document.getElementById('contact-info');

    // Toggle the menu on mobile
    menuToggle.addEventListener('click', () => {
        mainMenu.classList.toggle('hidden');
        contactInfo.classList.toggle('hidden');
    });
});
