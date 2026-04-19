document.addEventListener('DOMContentLoaded', function () {
  var sections = document.querySelectorAll('[data-fade]');

  if (!('IntersectionObserver' in window)) {
    sections.forEach(function (section) {
      section.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.18
  });

  sections.forEach(function (section) {
    section.classList.add('fade-in-up');
    observer.observe(section);
  });
});
