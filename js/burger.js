document.addEventListener('DOMContentLoaded', function () {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', function () {
            const isOpen = navMenu.classList.toggle('active');
            burgerBtn.setAttribute('aria-expanded', isOpen);
            burgerBtn.textContent = isOpen ? '✕' : '☰';
        });

        // Tutup menu otomatis saat salah satu link diklik
        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
                burgerBtn.setAttribute('aria-expanded', 'false');
                burgerBtn.textContent = '☰';
            });
        });
    }
});