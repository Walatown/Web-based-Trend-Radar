import { getTrends } from './databaseConnection.js';

export async function loadAndPlaceTrends(containerId = 'shape-container') {
  const trends = await getTrends();

  trends.forEach(trend => {
    if (trend.Name?.toLowerCase() === 'other') return;
    console.log("Trend data:", trend.Shape);
    placeShapeAt(
      trend.xRatio,
      trend.yRatio,
      trend.Shape?.toLowerCase() || 'circle',
      {
        id: `trend-${trend.Id}`,
        label: trend.Name,
        type: trend.Label?.toLowerCase() || 'unknown',
      },
      containerId
    );
  });
}

function placeShapeAt(xRatio, yRatio, shape, options = {}, containerId = 'shape-container') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const x = rect.width * xRatio;
  const y = rect.height * yRatio;

  const div = document.createElement('div');
  div.classList.add('shape', shape.toLowerCase());
  div.style.left = `${x}px`;
  div.style.top = `${y}px`;

  if (options.color) div.style.backgroundColor = options.color;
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

  container.appendChild(div);

  div.addEventListener('mouseenter', (e) => {
    const label = div.getAttribute('data-label');
    shapeTooltip.textContent = label;
    shapeTooltip.style.display = 'block';

    document.querySelectorAll('.shape').forEach(s => {
      if (!s.classList.contains('shape-highlight')) {
        s.style.zIndex = '1';
      }
    });

    div.style.zIndex = '9999';
  });

  div.addEventListener('mouseleave', () => {
    shapeTooltip.style.display = 'none';
    if (!div.classList.contains('shape-highlight')) {
      div.style.zIndex = '1';
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {

  const filterButtons = document.querySelectorAll(".filter-btn");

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

      document.querySelectorAll(`.filter-btn[data-filter-type="${filterType}"]`).forEach(btn => {
        btn.classList.remove("active");
      });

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

    console.log('🧪 Active filters:', activeFilters); // <--- Add this line
  }

  // OPEN "OVERVIEW" BUTTON: populate #modal-shape-container
  document.getElementById('open-overview').addEventListener('click', () => {
    const modal = document.getElementById('radar-modal');
    modal.style.display = 'block';

    // Wait one tick so that #modal-shape-container has real dimensions
    setTimeout(() => {
      const modalContainer = document.getElementById('modal-shape-container');

      // Clear any existing dots in the modal (if reopening)
      document.getElementById('modal-shape-container').innerHTML = '';

      // For each saved dot, compute its absolute position in the modal
      // allDotData.forEach(({ xRatio, yRatio, shape, options }) => {
      //   const rect = modalContainer.getBoundingClientRect();
      //   const x = rect.width * xRatio;
      //   const y = rect.height * yRatio;

      //   const div = document.createElement('div');
      //   div.classList.add('shape', shape.toLowerCase());
      //   div.style.left = `${x}px`;
      //   div.style.top = `${y}px`;

      //   if (options.color) {
      //     div.style.backgroundColor = options.color;
      //   }
      //   if (options.size) {
      //     div.style.width = `${options.size}px`;
      //     div.style.height = `${options.size}px`;
      //   }
      //   if (options.id) {
      //     div.setAttribute('data-id', options.id);
      //     div.setAttribute('data-type', options.type || '');
      //     div.setAttribute('data-impact', options.impact || '');
      //     div.setAttribute('data-time', options.time || '');
      //   }

      //   div.setAttribute(
      //     'data-label',
      //     options.label || `(${xRatio.toFixed(2)}, ${yRatio.toFixed(2)})`
      //   );

      //   modalContainer.appendChild(div);
      // });
      loadAndPlaceTrends('modal-shape-container');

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

const shapeTooltip = document.createElement('div');
shapeTooltip.className = 'tooltip';
document.body.appendChild(shapeTooltip);

document.querySelectorAll('.shape').forEach(shape => {
  shape.addEventListener('mouseenter', (e) => {
    const label = shape.getAttribute('data-label');
    shapeTooltip.textContent = label;
    shapeTooltip.style.display = 'block';
  });

  shape.addEventListener('mousemove', (e) => {
    shapeTooltip.style.left = `${e.clientX + 10}px`;
    shapeTooltip.style.top = `${e.clientY - 10}px`;
  });

  shape.addEventListener('mouseleave', () => {
    shapeTooltip.style.display = 'none';
  });
});

/**
 * On window.load, place all initial dots into the main radar.
 * These calls populate allDotData and render in "#shape-container".
 */
window.addEventListener('load', () => {

  loadAndPlaceTrends();
  window.addEventListener('load', () => {
    loadAndPlaceTrends();
  });
});



