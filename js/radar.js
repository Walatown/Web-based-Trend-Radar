// Store all dot data on page load
const allDotData = [];

/**
 * placeShapeAt(xRatio, yRatio, shape, options)
 *
 * - Records each dot's data (xRatio, yRatio, shape, options) into allDotData.
 * - Immediately draws a dot into the main "#shape-container".
 * - DOES NOT draw into "#modal-shape-container" here, because that container is hidden at load.
 */
function placeShapeAt(xRatio, yRatio, shape, options = {}) {
  // Save this data for later use in the modal
  allDotData.push({ xRatio, yRatio, shape, options });

  // Draw into the main radar only
  const container = document.getElementById('shape-container');
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const x = rect.width * xRatio;
  const y = rect.height * yRatio;

  const div = document.createElement('div');
  div.classList.add('shape', shape.toLowerCase());
  div.style.left = `${x}px`;
  div.style.top = `${y}px`;

  if (options.color) {
    div.style.backgroundColor = options.color;
  }
  if (options.size) {
    div.style.width = `${options.size}px`;
    div.style.height = `${options.size}px`;
  }
  if (options.id) {
    div.setAttribute('data-id', options.id);
    div.setAttribute('data-type', options.type || '');
    div.setAttribute('data-impact', options.impact || '');
    div.setAttribute('data-time', options.time || '');
  }

  // Tooltip label
  div.setAttribute(
    'data-label',
    options.label || `(${xRatio.toFixed(2)}, ${yRatio.toFixed(2)})`
  );

  container.appendChild(div);
}

document.addEventListener('DOMContentLoaded', () => {
  // FILTER BUTTON LOGIC
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Store active filters
  const activeFilters = {
    type: null,
    impact: null,
    time: null
  };

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filterType = button.getAttribute('data-filter-type');
      const filterValue = button.getAttribute('data-filter-value');
      const isSelected = button.classList.contains('active');

      // Deselect all buttons of the same type
      document
        .querySelectorAll(`.filter-btn[data-filter-type="${filterType}"]`)
        .forEach(btn => btn.classList.remove('active'));

      // Toggle this button
      if (!isSelected) {
        button.classList.add('active');
        activeFilters[filterType] = filterValue;
      } else {
        activeFilters[filterType] = null;
      }

      applyFilters();
    });
  });

  function applyFilters() {
    // This affects all dots in both containers once they exist
    const allDots = document.querySelectorAll('.shape');
    const allCards = document.querySelectorAll('.component');

    allDots.forEach(dot => {
      const matchesType =
        !activeFilters.type || dot.getAttribute('data-type') === activeFilters.type;
      const matchesImpact =
        !activeFilters.impact || dot.getAttribute('data-impact') === activeFilters.impact;
      const matchesTime =
        !activeFilters.time || dot.getAttribute('data-time') === activeFilters.time;

      dot.style.display = matchesType && matchesImpact && matchesTime ? 'block' : 'none';
    });

    allCards.forEach(card => {
      const matchesType = !activeFilters.type || card.getAttribute('data-type') === activeFilters.type;
      const matchesImpact = !activeFilters.impact || card.getAttribute('data-impact') === activeFilters.impact;
      const matchesTime = !activeFilters.time || card.getAttribute('data-time') === activeFilters.time;

      card.style.display = (matchesType && matchesImpact && matchesTime) ? 'block' : 'none';
    });
  }

  // OPEN "OVERVIEW" BUTTON: populate #modal-shape-container
  document.getElementById('open-overview').addEventListener('click', () => {
    const modal = document.getElementById('radar-modal');
    modal.style.display = 'block';

    // Wait one tick so that #modal-shape-container has real dimensions
    setTimeout(() => {
      const modalContainer = document.getElementById('modal-shape-container');

      // Clear any existing dots in the modal (if reopening)
      modalContainer.innerHTML = '';

      // For each saved dot, compute its absolute position in the modal
      allDotData.forEach(({ xRatio, yRatio, shape, options }) => {
        const rect = modalContainer.getBoundingClientRect();
        const x = rect.width * xRatio;
        const y = rect.height * yRatio;

        const div = document.createElement('div');
        div.classList.add('shape', shape.toLowerCase());
        div.style.left = `${x}px`;
        div.style.top = `${y}px`;

        if (options.color) {
          div.style.backgroundColor = options.color;
        }
        if (options.size) {
          div.style.width = `${options.size}px`;
          div.style.height = `${options.size}px`;
        }
        if (options.id) {
          div.setAttribute('data-id', options.id);
          div.setAttribute('data-type', options.type || '');
          div.setAttribute('data-impact', options.impact || '');
          div.setAttribute('data-time', options.time || '');
        }

        div.setAttribute(
          'data-label',
          options.label || `(${xRatio.toFixed(2)}, ${yRatio.toFixed(2)})`
        );

        modalContainer.appendChild(div);
      });

      // Re-apply filters so that any "activeFilters" hide/show consistently
      applyFilters();
    }, 0);
  });

  // CLOSE "OVERVIEW" BUTTON: hide the modal
  document.getElementById('close-overview').addEventListener('click', () => {
    const modal = document.getElementById('radar-modal');
    modal.style.display = 'none';
  });
});

/**
 * On window.load, place all initial dots into the main radar.
 * These calls populate allDotData and render in "#shape-container".
 */
window.addEventListener('load', () => {
  placeShapeAt(0.4, 0.4, 'circle', { id: 'trend-4', type: 'technology' });
  placeShapeAt(0.3, 0.2, 'triangle', {
    label: 'Humanoids',
    id: 'trend-2',
    type: 'social',
    impact: 'low',
    time: '10+'
  });
  placeShapeAt(0.4, 0.7, 'circle', {
    label: 'Labour Shortage',
    id: 'trend-3',
    type: 'technology',
    impact: 'high',
    time: '10+'
  });
  placeShapeAt(0.6, 0.6, 'triangle', { id: 'trend-5', type: 'social' });
  placeShapeAt(0.45, 0.35, 'triangle', {
    label: 'Net Zero',
    id: 'trend-7',
    type: 'social'
  });
  placeShapeAt(0.55, 0.35, 'triangle', {
    label: 'Spacial Constraints',
    id: 'trend-6',
    type: 'social'
  });
  // Test for a custom dot
  placeShapeAt(0.5, 0.4, 'circle', {
    label: 'Generative AI',
    id: 'trend-1',
    type: 'technology',
    impact: 'highest',
    time: '0-3'
  });
});