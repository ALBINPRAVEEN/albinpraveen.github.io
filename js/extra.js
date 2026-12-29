(function () {
  var b = document.getElementById('theme-toggle');
  function set(on) {
    document.body.classList.toggle('dark', on);
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? '☀' : '☾';
  }
  var saved;
  try { saved = localStorage.getItem('dark'); } catch (e) {}
  set(saved === '1');
  b.addEventListener('click', function () {
    var on = !document.body.classList.contains('dark');
    set(on);
    try { localStorage.setItem('dark', on ? '1' : '0'); } catch (e) {}
  });
})();
