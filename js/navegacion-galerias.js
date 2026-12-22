(() => {
  const galerias = [
    { visor: 'visor', selector: '.foto-galeria' },
    { visor: 'visorTerminados', selector: '.juego-terminado-imagen', grupo: '.galeria-terminados' },
    { visor: 'indiceVisor', selector: '[data-foto]', grupo: '.indice-items' }
  ];

  galerias.forEach(({ visor: id, selector, grupo }) => {
    const visor = document.getElementById(id);
    const imagen = visor?.querySelector('.visor-imagen');
    if (!imagen) return;

    let fotos = [];
    let posicion = 0;
    let inicioGesto = null;
    const abierto = () => visor.open || visor.classList.contains('abierto');
    visor.classList.add('visor-navegable');
    imagen.draggable = false;

    const contador = document.createElement('span');
    contador.className = 'visor-contador';
    contador.setAttribute('role', 'status');
    contador.hidden = true;
    visor.appendChild(contador);

    function actualizarContador() {
      contador.hidden = fotos.length === 0;
      contador.textContent = `${posicion + 1} de ${fotos.length}`;
      contador.setAttribute('aria-label', `Foto ${contador.textContent}`);
    }

    function cambiarFoto(paso) {
      if (!fotos.length) return;
      posicion = (posicion + paso + fotos.length) % fotos.length;
      const foto = fotos[posicion];
      imagen.src = foto.dataset.foto || foto.dataset.imagen;
      imagen.alt = foto.dataset.nombre || foto.querySelector('img')?.alt || 'Imagen ampliada';
      const titulo = visor.querySelector('[data-visor-titulo]');
      if (titulo) titulo.textContent = imagen.alt;
      actualizarContador();
    }

    function crearFlecha(texto, etiqueta, paso, clase) {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = `visor-flecha ${clase}`;
      boton.textContent = texto;
      boton.setAttribute('aria-label', etiqueta);
      boton.hidden = true;
      boton.addEventListener('click', () => cambiarFoto(paso));
      visor.appendChild(boton);
      return boton;
    }

    const anterior = crearFlecha('‹', 'Foto anterior', -1, 'visor-anterior');
    const siguiente = crearFlecha('›', 'Foto siguiente', 1, 'visor-siguiente');

    document.addEventListener('click', evento => {
      const boton = evento.target.closest(selector);
      if (!boton) return;
      const contenedor = grupo ? boton.closest(grupo) : document;
      if (!contenedor) return;
      const rutaSeleccionada = boton.dataset.foto || boton.dataset.imagen;
      const rutasVistas = new Set();
      fotos = Array.from(contenedor.querySelectorAll(selector)).filter(foto => {
        const ruta = foto.dataset.foto || foto.dataset.imagen;
        if (rutasVistas.has(ruta)) return false;
        rutasVistas.add(ruta);
        return true;
      });
      posicion = fotos.findIndex(foto =>
        (foto.dataset.foto || foto.dataset.imagen) === rutaSeleccionada
      );
      inicioGesto = null;
      anterior.hidden = siguiente.hidden = fotos.length < 2;
      actualizarContador();
    }, true);

    document.addEventListener('keydown', evento => {
      if (!abierto() || fotos.length < 2) return;
      if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return;
      evento.preventDefault();
      cambiarFoto(evento.key === 'ArrowLeft' ? -1 : 1);
    });

    imagen.addEventListener('touchstart', evento => {
      inicioGesto = abierto() && evento.touches.length === 1
        ? { x: evento.touches[0].clientX, y: evento.touches[0].clientY }
        : null;
    }, { passive: true });
    imagen.addEventListener('touchmove', evento => {
      if (evento.touches.length !== 1) inicioGesto = null;
    }, { passive: true });
    imagen.addEventListener('touchcancel', () => { inicioGesto = null; }, { passive: true });
    imagen.addEventListener('touchend', evento => {
      const inicio = inicioGesto;
      inicioGesto = null;
      if (!inicio || !abierto() || evento.touches.length || evento.changedTouches.length !== 1) return;
      const fin = evento.changedTouches[0];
      const dx = fin.clientX - inicio.x;
      const dy = fin.clientY - inicio.y;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      cambiarFoto(dx < 0 ? 1 : -1);
    }, { passive: true });
  });
})();
