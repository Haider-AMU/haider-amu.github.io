// Topic filter for the Publications page. Also reads ?area=soc or ?area=preprint from the URL.
(function () {
  var chips = document.querySelectorAll('.chip');
  var papers = document.querySelectorAll('.paper');
  var count = document.getElementById('pub-count');
  function isPreprint(p) {
    return p.getAttribute('data-preprint') === 'true' || p.querySelector('.tag-preprint') !== null;
  }
  function apply(area) {
    var n = 0;
    papers.forEach(function (p) {
      var show = area === 'all'
        || (area === 'preprint' ? isPreprint(p) : p.getAttribute('data-area') === area);
      p.hidden = !show; if (show) n++;
    });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === area); });
    if (count) count.textContent = n + (n === 1 ? ' paper' : ' papers');
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { apply(c.getAttribute('data-filter')); }); });
  var m = location.search.match(/area=([\w-]+)/);
  if (m && document.querySelector('.chip[data-filter="' + m[1] + '"]')) apply(m[1]);
})();