(function () {
    'use strict';
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.getElementById('main-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
        const isOpen = menu.classList.toggle('active');
        toggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
            menu.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    /* If the viewport widens past the mobile layout while the menu is open,
       the toggle disappears: close the menu so page scrolling is not left locked. */
    window.addEventListener('resize', function () {
        if (menu.classList.contains('active') && getComputedStyle(toggle).display === 'none') {
            menu.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('active')) {
            menu.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            toggle.focus();
        }
    });

    /* While the menu is open, Tab and Shift+Tab cycle through the toggle and the menu links. */
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab' || !menu.classList.contains('active')) return;
        const stops = [toggle].concat(Array.from(menu.querySelectorAll('a')));
        const at = stops.indexOf(document.activeElement);
        const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : (at + 1) % stops.length;
        e.preventDefault();
        stops[next].focus();
    });
})();
