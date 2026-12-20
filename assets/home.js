// The home page's arrivals: cards and steps rise in one after another as they
// scroll into view. Without this file (or with reduced motion) everything is
// simply there. Nothing here talks to the network.
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var groups = document.querySelectorAll('.features, .steps, .sees, .section-head, .flow');
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var kids = e.target.matches('.features, .steps, .sees') ? e.target.children : [e.target];
      Array.prototype.forEach.call(kids, function (k, i) {
        setTimeout(function () { k.classList.add('in'); }, i * 90);
      });
      obs.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  Array.prototype.forEach.call(groups, function (g) {
    if (g.getBoundingClientRect().top < window.innerHeight) return;
    var kids = g.matches('.features, .steps, .sees') ? g.children : [g];
    Array.prototype.forEach.call(kids, function (k) { k.classList.add('reveal'); });
    obs.observe(g);
  });
})();
