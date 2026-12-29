(function () {
  var root = document.documentElement;
  try {
    root.dataset.theme = localStorage.getItem('finnance.ui.theme') === 'dark' ? 'dark' : 'light';
  } catch {
    root.dataset.theme = 'light';
  }
})();
