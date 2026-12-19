(function () {
  var button = document.querySelector('.announce-dismiss');
  if (!button) return;
  button.addEventListener('click', function () {
    document.documentElement.classList.add('announce-dismissed');
    try {
      localStorage.setItem('ilockedout-announce-dismissed', '1');
    } catch (e) {}
  });
})();
