import { getTrends } from './databaseConnection.js';

export async function loadAndPlaceTrends() {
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
      }

    );
  });
}

function placeShapeAt(xRatio, yRatio, shape, options = {}) {
  const container = document.getElementById('shape-container');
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
    div.setAttribute('data-type', options.type);    
    div.setAttribute('data-impact', options.impact);  
    div.setAttribute('data-time', options.time);      
}


  div.setAttribute('data-label', options.label || `(${xRatio.toFixed(2)}, ${yRatio.toFixed(2)})`);
  container.appendChild(div);
}

document.addEventListener("DOMContentLoaded", () => {

  const filterButtons = document.querySelectorAll(".filter-btn");

  const activeFilters = {
    type: null,
    impact: null,
    time: null
  };

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filterType = button.getAttribute("data-filter-type");
      const filterValue = button.getAttribute("data-filter-value");
      const isSelected = button.classList.contains("active");

      document.querySelectorAll(`.filter-btn[data-filter-type="${filterType}"]`).forEach(btn => {
        btn.classList.remove("active");
      });

      if (!isSelected) {
        button.classList.add("active");
        activeFilters[filterType] = filterValue;
      } else {
        activeFilters[filterType] = null;
      }

      applyFilters();
    });
  });

  function applyFilters() {
    const allDots = document.querySelectorAll(".shape");
    const allCards = document.querySelectorAll(".component");

    allDots.forEach(dot => {
      const matchesType = !activeFilters.type || dot.getAttribute("data-type") === activeFilters.type;
      const matchesImpact = !activeFilters.impact || dot.getAttribute("data-impact") === activeFilters.impact;
      const matchesTime = !activeFilters.time || dot.getAttribute("data-time") === activeFilters.time;

      if (matchesType && matchesImpact && matchesTime) {
        dot.style.display = "block";
      } else {
        dot.style.display = "none";
      }
    });
      allCards.forEach(card => {
    const matchesType = !activeFilters.type || card.getAttribute("data-type") === activeFilters.type;
    const matchesImpact = !activeFilters.impact || card.getAttribute("data-impact") === activeFilters.impact;
    const matchesTime = !activeFilters.time || card.getAttribute("data-time") === activeFilters.time;

    card.style.display = (matchesType && matchesImpact && matchesTime) ? "block" : "none";
  });
  }
});


window.addEventListener('load', () => {

  loadAndPlaceTrends();
  window.addEventListener('load', () => {
    loadAndPlaceTrends();
  });
});

