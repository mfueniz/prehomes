/**
 * Prehomes · Universidad de los Andes
 * Efecto de entrada: barrido + desvanecido.
 *
 * Los elementos con [data-reveal] entran uno tras otro dentro de su grupo
 * ([data-reveal-group]). La animación está en el CSS (sección 8); este
 * archivo solo la orquesta:
 *   1. Marca <html> con .has-reveal para ocultar los elementos desde el inicio.
 *   2. Espera la tipografía (con un tope) para que el texto no salte.
 *   3. Asigna el retraso de cada elemento y activa .is-revealed.
 *   4. Al terminar, limpia el elemento para que quede como si nada.
 *
 * Se carga en el <head> sin defer para evitar un parpadeo inicial.
 */
(() => {
  const START_DELAY = 100; // ms antes del primer elemento
  const STAGGER = 120;     // ms entre elementos de un mismo grupo
  const MAX_WAIT = 1500;   // ms máximos esperando la tipografía

  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const root = document.documentElement;
  root.classList.add('has-reveal');

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const nextFrame = () => new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });

  const reveal = () => {
    const counters = new Map();

    document.querySelectorAll('[data-reveal]').forEach((element) => {
      const group = element.closest('[data-reveal-group]') ?? document.body;
      const index = counters.get(group) ?? 0;
      counters.set(group, index + 1);

      element.style.setProperty('--reveal-delay', `${START_DELAY + index * STAGGER}ms`);
      element.addEventListener('animationend', () => {
        element.removeAttribute('data-reveal');
        element.style.removeProperty('--reveal-delay');
      }, { once: true });
    });

    root.classList.add('is-revealed');
  };

  const start = async () => {
    await nextFrame(); // deja que el navegador empiece a cargar las fuentes
    await Promise.race([document.fonts?.ready, wait(MAX_WAIT)]);
    reveal();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
