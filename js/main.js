(function () {
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  // FAQ language switch: both languages are in the HTML, this only shows one
  var faq = document.getElementById('faq');
  var langButtons = Array.prototype.slice.call(faq.querySelectorAll('.lang-switch button'));
  langButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      faq.setAttribute('data-lang', button.getAttribute('data-lang'));
      langButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
    });
  });

  // Gallery lightbox
  var dialog = document.querySelector('.lightbox');
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  if (!dialog.showModal) return; // Older browsers: links open the photo directly

  var image = dialog.querySelector('img');
  var caption = dialog.querySelector('figcaption');
  var buttons = Array.prototype.slice.call(dialog.querySelectorAll('button'));
  var current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    var thumb = links[current].querySelector('img');
    image.src = links[current].href;
    image.alt = thumb.alt;
    caption.textContent = thumb.alt + ' (' + (current + 1) + ' of ' + links.length + ')';
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector('.lb-close').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'Tab') { // Keep focus inside the viewer
      e.preventDefault();
      var step = e.shiftKey ? buttons.length - 1 : 1;
      buttons[(buttons.indexOf(document.activeElement) + step) % buttons.length].focus();
    }
  });

  // Clicking the dark area around the photo closes the viewer
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.tagName === 'FIGURE') dialog.close();
  });

  // Return focus to the photo that was last shown
  dialog.addEventListener('close', function () { links[current].focus(); });
})();
