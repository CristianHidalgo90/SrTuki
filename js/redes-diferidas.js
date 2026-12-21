(() => {
  const solicitados = new Set();
  function cargarScript(ruta) {
    const url = new URL(ruta, document.baseURI).href;
    if (solicitados.has(url) || [...document.scripts].some(script => script.src === url)) return;
    solicitados.add(url);
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    document.body.appendChild(script);
  }

  function cargarAlVer(selector, cargar) {
    const contenedor = document.querySelector(selector);
    if (!contenedor) return;
    if (!('IntersectionObserver' in window)) {
      cargar();
      return;
    }
    const observador = new IntersectionObserver(entradas => {
      if (!entradas.some(entrada => entrada.isIntersecting)) return;
      observador.disconnect();
      cargar();
    }, { rootMargin: '0px', threshold: 0 });
    observador.observe(contenedor);
  }

  cargarAlVer('.instagram-wrapper', () => cargarScript('js/instagram.js?v=20261026'));
  cargarAlVer('.twitter-wrapper', () => cargarScript('https://platform.twitter.com/widgets.js'));
})();
