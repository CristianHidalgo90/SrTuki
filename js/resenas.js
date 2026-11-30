(() => {
  document.querySelectorAll('.resenas-anio').forEach((grupo, indice) => {
    const lista = grupo.querySelector('.lista-resenas');
    if (!lista) return;
    const adicionales = [...lista.querySelectorAll(':scope > .resena-juego')].slice(2);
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
})();
