// Theme behaviour, in plain JavaScript:
// - images in a post that are at least as wide as the text column get .full-img,
//   which lets them break out a little wider (see screen.css)
// - the home page's scroll-down arrow scrolls smoothly to the posts
(function () {
    'use strict';

    var content = document.querySelector('.post-content');

    function sizeImages() {
        if (!content) return;
        var columnWidth = content.offsetWidth;
        content.querySelectorAll('img').forEach(function (img) {
            img.classList.toggle('full-img', img.naturalWidth >= columnWidth);
        });
    }

    if (content) {
        content.querySelectorAll('img').forEach(function (img) {
            if (!img.complete) img.addEventListener('load', sizeImages);
        });
        sizeImages();

        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(sizeImages, 100);
        });
    }

    document.querySelectorAll('.scroll-down').forEach(function (link) {
        link.addEventListener('click', function (event) {
            var target = document.querySelector(link.hash);
            if (!target) return;
            event.preventDefault();
            var offset = parseInt(link.getAttribute('data-offset'), 10) || 0;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.pageYOffset + offset,
                behavior: 'smooth'
            });
        });
    });
})();
