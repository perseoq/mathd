document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('details.details').forEach(function (el) {
    el.addEventListener('toggle', function () {
      if (this.open && typeof MathJax !== 'undefined') {
        MathJax.typesetPromise([this]).catch(function () {});
      }
    });
  });
});
