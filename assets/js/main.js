/**
 * Lenguajes Artísticos · ESRN N.º 23
 * Lógica del sitio: elegir turno y año, y mostrar solo los materiales que corresponden.
 * (El menú desplegable en celular lo maneja Bootstrap.)
 */
(() => {
  'use strict';

  // --- Elementos del DOM -------------------------------------------------
  const nav = document.querySelector('#main-nav');
  const items = [...document.querySelectorAll('.material-item')];
  const turnoButtons = [...document.querySelectorAll('[data-turno-btn]')];
  const yearButtons = [...document.querySelectorAll('.filter')];
  const yearTiles = [...document.querySelectorAll('.course-tile')];
  const materialsNote = document.querySelector('#materials-note');
  const emptyMessage = document.querySelector('#empty-message');

  // --- Textos -------------------------------------------------------------
  const TURNO_NAMES = {
    manana: 'Turno mañana · Orientación en Informática',
    tarde: 'Turno tarde · Orientación en Comunicación',
  };
  const DEFAULT_NOTE = materialsNote.textContent;
  const DEFAULT_EMPTY = emptyMessage.textContent;

  // --- Estado --------------------------------------------------------------
  let currentTurno = null;   // 'manana' | 'tarde' | null
  let currentCourse = null;  // '1' | '2' | '3' | '4' | 'all' | null

  // --- Funciones -------------------------------------------------------------
  /** Marca como activo (y accesible) el botón que coincide con el valor elegido. */
  function setPressed(buttons, isSelected) {
    buttons.forEach((button) => {
      const selected = isSelected(button);
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }

  /** Cantidad de tarjetas que se muestran con el turno y el año elegidos. */
  function updateCards() {
    const ready = currentTurno !== null && currentCourse !== null;
    let visible = 0;

    items.forEach((item) => {
      const show = ready
        && item.dataset.turno === currentTurno
        && (currentCourse === 'all' || item.dataset.course === currentCourse);
      item.hidden = !show;
      if (show) visible += 1;
    });

    return visible;
  }

  function updateNote() {
    if (currentTurno === null) {
      materialsNote.textContent = 'Elegí tu turno y tu año para ver los trabajos prácticos.';
    } else if (currentCourse === null) {
      materialsNote.textContent = `${TURNO_NAMES[currentTurno]}. Elegí tu año para ver los trabajos prácticos.`;
    } else {
      materialsNote.textContent = `${TURNO_NAMES[currentTurno]}. ${DEFAULT_NOTE}`;
    }
  }

  function updateEmptyMessage(visible) {
    if (currentTurno === null && currentCourse === null) {
      emptyMessage.textContent = 'Elegí tu turno y tu año para ver los trabajos prácticos.';
    } else if (currentTurno === null) {
      emptyMessage.textContent = 'Elegí tu turno para ver los trabajos prácticos.';
    } else if (currentCourse === null) {
      emptyMessage.textContent = 'Elegí tu año para ver los trabajos prácticos.';
    } else if (visible === 0 && currentTurno === 'tarde') {
      emptyMessage.textContent = 'Los trabajos prácticos del turno tarde (Orientación en Comunicación) se publicarán próximamente.';
    } else {
      emptyMessage.textContent = DEFAULT_EMPTY;
    }
    emptyMessage.hidden = visible !== 0;
  }

  function render() {
    const visible = updateCards();
    setPressed(yearButtons, (b) => b.dataset.filter === currentCourse);
    setPressed(yearTiles, (b) => b.dataset.filter === currentCourse);
    setPressed(turnoButtons, (b) => b.dataset.turnoBtn === currentTurno);
    updateNote();
    updateEmptyMessage(visible);
  }

  // --- Eventos -------------------------------------------------------------
  turnoButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currentTurno = button.dataset.turnoBtn;
      render();
    });
  });

  [...yearButtons, ...yearTiles].forEach((button) => {
    button.addEventListener('click', () => {
      currentCourse = button.dataset.filter;
      render();
      // Al elegir el año desde el "Acceso rápido", llevamos a la biblioteca.
      if (button.classList.contains('course-tile')) {
        document.querySelector('#materiales').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Cierra el menú del celular al tocar un enlace.
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && nav.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });

  render();
})();
