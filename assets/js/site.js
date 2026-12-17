/* Personal additions; navigation and themes use the upstream scripts. */
(() => {
  const map = document.querySelector('.visitor-map');
  map?.addEventListener('toggle', () => {
    if (!map.open || map.dataset.loaded) return;
    map.dataset.loaded = 'true';
    const script = document.createElement('script');
    script.id = 'clustrmaps';
    script.src = 'https://cdn.clustrmaps.com/map_v2.js?cl=ffffff&w=268&t=tt&d=32HsWfCBlA3pH7w0_vhA1pzvtzoDkcXu1bg9Hg3yTQo';
    script.async = true;
    map.append(script);
  });
})();
