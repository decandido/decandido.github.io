// "Book a call" links get their URL only once they scroll into view or are
// hovered, focused or tapped. The URL is assembled at runtime so it isn't
// present in the HTML for scrapers.
(function () {
  var links = document.querySelectorAll('.js-cal');
  if (!links.length) return;
  var href = ['https://', 'cal', '.com/', 'decandido', '/chat'].join('');

  function reveal(el) {
    if (el.classList.contains('is-revealed')) return;
    el.href = href;
    el.classList.add('is-revealed');
  }

  links.forEach(function (el) {
    ['mouseenter', 'focus', 'touchstart'].forEach(function (type) {
      el.addEventListener(type, function () { reveal(el); }, { once: true, passive: true });
    });
  });

  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          reveal(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    links.forEach(function (el) { obs.observe(el); });
  } else {
    setTimeout(function () { links.forEach(reveal); }, 3000);
  }
}());
