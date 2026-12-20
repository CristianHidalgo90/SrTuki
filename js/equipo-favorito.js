document.querySelectorAll(".pokemon").forEach((pokemon) => {
      pokemon.setAttribute("tabindex", "0");
      pokemon.setAttribute("role", "button");

      const sprite = pokemon.querySelector(".sprite");
      const nombre = sprite?.alt || "Pokémon";
      pokemon.setAttribute("aria-label", "Mostrar " + nombre);

      const alternarPokemon = () => {
        const seActiva = !pokemon.classList.contains("activo");

        document.querySelectorAll(".pokemon.activo").forEach((otro) => {
          if (otro !== pokemon) {
            otro.classList.remove("activo");
            const otroSprite = otro.querySelector(".sprite");
            otro.setAttribute("aria-label", "Mostrar " + (otroSprite?.alt || "Pokémon"));
          }
        });

        pokemon.classList.toggle("activo", seActiva);
        pokemon.setAttribute(
          "aria-label",
          (seActiva ? "Ocultar " : "Mostrar ") + nombre
        );
      };

      pokemon.addEventListener("click", alternarPokemon);

      pokemon.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          alternarPokemon();
        }
      });
    });

// Keep the same interactive team in the mobile footer and desktop greeting.
(() => {
  const team = document.querySelector('.console-team');
  const footer = document.querySelector('.rd-footer');
  const backToTop = footer?.querySelector('.rd-top');
  if (!team || !footer || !backToTop) return;
  const originalParent = team.parentNode;
  const originalNextSibling = team.nextSibling;
  const mobile = window.matchMedia('(max-width: 760px)');
  const positionTeam = () => {
    if (mobile.matches) {
      footer.insertBefore(team, backToTop);
    } else {
      originalParent.insertBefore(team, originalNextSibling);
    }
    footer.classList.toggle('has-mobile-team', mobile.matches);
  };
  positionTeam();
  mobile.addEventListener('change', positionTeam);
})();
