// Runs before first paint so the saved theme never flashes.
(function () {
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (e) {}
})();
// After a language switch the photo is already in place, so the opening movement is skipped.
addEventListener('pagereveal', function (event) {
  if (event.viewTransition) document.documentElement.dataset.arrived = '';
});
// Fresh visits lay out the first screen first. Links to a section and "back" need every height at once.
(function () {
  var visit = performance.getEntriesByType('navigation')[0];
  if (location.hash || !visit || visit.type !== 'navigate') return;
  document.documentElement.dataset.first = '';
  addEventListener('load', function () {
    setTimeout(function () {
      delete document.documentElement.dataset.first;
    }, 200);
  });
})();
