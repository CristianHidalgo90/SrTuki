(() => {
  document.querySelectorAll('.resenas-anio').forEach((grupo, indice) => {
    const lista = grupo.querySelector('.lista-resenas');
    if (!lista) return;
    const resenas = [...lista.querySelectorAll(':scope > .resena-juego')];
    const cantidad = grupo.querySelector('[data-resenas-cantidad]');
    if (cantidad) cantidad.textContent = `${resenas.length} ${resenas.length === 1 ? 'reseña' : 'reseñas'}`;
    const adicionales = resenas.slice(2);
    if (!adicionales.length) return;

    lista.id ||= `resenas-lista-${indice + 1}`;
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'resenas-ver-mas';
    boton.setAttribute('aria-controls', lista.id);
    const anio = grupo.querySelector('h2')?.textContent.trim() || '';

    function actualizar(expandido) {
      adicionales.forEach((resena) => { resena.hidden = !expandido; });
      boton.textContent = expandido ? 'Ver Menos' : 'Ver Más';
      boton.setAttribute('aria-expanded', String(expandido));
      boton.setAttribute('aria-label', `${boton.textContent} reseñas de ${anio}`);
    }

    actualizar(false);
    boton.addEventListener('click', () => {
      actualizar(boton.getAttribute('aria-expanded') !== 'true');
    });
    lista.after(boton);
  });

  function mostrarResenaEnlazada() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const resena = document.getElementById(id)?.closest('.resena-juego');
    if (!resena) return;
    const grupo = resena.closest('.resenas-anio');
    if (grupo?.tagName === 'DETAILS') grupo.open = true;
    const boton = grupo?.querySelector('.resenas-ver-mas');
    if (resena.hidden && boton?.getAttribute('aria-expanded') === 'false') boton.click();
    requestAnimationFrame(() => resena.scrollIntoView({ block: 'start' }));
  }
  window.addEventListener('hashchange', mostrarResenaEnlazada);
  mostrarResenaEnlazada();
})();
