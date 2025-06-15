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
      // placeShapeAt(0.51, 0.5, 'triangle', { label: 'This1', id: 'trend-6', type: "social" });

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

  // Store active filters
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

      // Deselect all buttons 
      document.querySelectorAll(`.filter-btn[data-filter-type="${filterType}"]`).forEach(btn => {
        btn.classList.remove("active");
      });

      // Toggle selected 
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


  // placeShapeAt(0.3, 0.2, 'triangle', { label: 'Humanoids', id: 'trend-2', type: "social", impact: "low", time: "10+"});

  // placeShapeAt(0.4, 0.7, 'circle', { label: 'Labour Shortage', id: 'trend-3', type: "technology", impact: "high", time: "10+"});

  // placeShapeAt(0.6, 0.6, 'triangle', { id: 'trend-5', type: "social" });

  // placeShapeAt(0.45, 0.35, 'triangle', { label: 'Net Zero', id: 'trend-7', type: "social"});

  // placeShapeAt(0.55, 0.35, 'triangle', { label: 'Spacial Constraints', id: 'trend-6', type: "social" });

  // placeShapeAt(0.42, 0.42, 'triangle', { label: 'This1', id: 'trend-6', type: "social" });
  // placeShapeAt(0.35, 0.35, 'triangle', { label: 'This2', id: 'trend-6', type: "social" });
  // placeShapeAt(0.46, 0.44, 'triangle', { label: 'This3', id: 'trend-6', type: "social" });
  // placeShapeAt(0.40, 0.32, 'triangle', { label: 'This4', id: 'trend-6', type: "social" });
  // placeShapeAt(0.5, 0.40, 'triangle', { label: 'This5', id: 'trend-6', type: "social" });

  placeShapeAt(0.51, 0.5, 'triangle', { label: 'This1', id: 'trend-6', type: "social" });
  // placeShapeAt(0.35, 0.5, 'triangle', { label: 'This2', id: 'trend-6', type: "social" });
  // placeShapeAt(0.51, 0.32, 'triangle', { label: 'This3', id: 'trend-6', type: "social" });
  // placeShapeAt(0.4, 0.35, 'triangle', { label: 'This4', id: 'trend-6', type: "social" });
  // placeShapeAt(0.63, 0.37, 'triangle', { label: 'This5', id: 'trend-6', type: "social" });

  // placeShapeAt(0.455, 0.435, 'triangle', { label: 'Trend 1', id: 'trend-1', type: 'social' });
  // placeShapeAt(0.39, 0.405, 'circle', { label: 'Trend 3', id: 'trend-3', type: 'technology' });
  // placeShapeAt(0.37, 0.455, 'circle', { label: 'Trend 5', id: 'trend-5', type: 'technology' });
  // placeShapeAt(0.485, 0.36, 'triangle', { label: 'Trend 9', id: 'trend-9', type: 'social' });
  // placeShapeAt(0.415, 0.37, 'triangle', { label: 'Trend 10', id: 'trend-10', type: 'social' });
  // placeShapeAt(0.51, 0.345, 'triangle', { label: 'Trend 11', id: 'trend-11', type: 'social' });
  // placeShapeAt(0.535, 0.38, 'circle', { label: 'Trend 12', id: 'trend-12', type: 'technology' });
  // placeShapeAt(0.485, 0.455, 'triangle', { label: 'Trend 23', id: 'trend-23', type: 'social' });
  // placeShapeAt(0.465, 0.40, 'circle', { label: 'Trend 24', id: 'trend-24', type: 'technology' });
  // placeShapeAt(0.545, 0.41, 'circle', { label: 'Trend 27', id: 'trend-27', type: 'technology' });
  // placeShapeAt(0.575, 0.38, 'circle', { label: 'Trend 38', id: 'trend-38', type: 'technology' });
  // placeShapeAt(0.425, 0.475, 'circle', { label: 'Trend 43', id: 'trend-43', type: 'technology' });
  // placeShapeAt(0.52, 0.435, 'circle', { label: 'Trend 45', id: 'trend-45', type: 'technology' });
  // placeShapeAt(0.505, 0.41, 'circle', { label: 'Trend 46', id: 'trend-46', type: 'technology' });


  // placeShapeAt(0.58, 0.22, 'circle', { label: 'Trend 28', id: 'trend-28', type: 'technology' });
  // placeShapeAt(0.62, 0.30, 'circle', { label: 'Trend 45', id: 'trend-45', type: 'technology' });


  






  // placeShapeAt(0, 0, 'triangle', { label: 'This4', id: 'trend-6', type: "social" });
  // placeShapeAt(0, 1, 'triangle', { label: 'This4', id: 'trend-6', type: "social" });
  // placeShapeAt(1, 0, 'triangle', { label: 'This4', id: 'trend-6', type: "social" });
  // placeShapeAt(1, 1, 'triangle', { label: 'This4', id: 'trend-6', type: "social" });



  // placeShapeAt(0.386, 0.466, 'triangle', { label: '1', id: 'trend-1', type: 'social' });
  // placeShapeAt(0.499, 0.292, 'triangle', { label: '2', id: 'trend-2', type: 'social' });
  // placeShapeAt(0.526, 0.389, 'circle', { label: '3', id: 'trend-3', type: 'technology' });
  // placeShapeAt(0.704, 0.501, 'triangle', { label: '4', id: 'trend-4', type: 'social' });
  // placeShapeAt(0.484, 0.457, 'circle', { label: '5', id: 'trend-5', type: 'technology' });
  // placeShapeAt(0.333, 0.387, 'triangle', { label: '6', id: 'trend-6', type: 'social' });
  // placeShapeAt(0.613, 0.319, 'triangle', { label: '7', id: 'trend-7', type: 'social' });
  // placeShapeAt(0.547, 0.317, 'circle', { label: '8', id: 'trend-8', type: 'technology' });
  // placeShapeAt(0.436, 0.403, 'triangle', { label: '9', id: 'trend-9', type: 'social' });
  // placeShapeAt(0.479, 0.413, 'triangle', { label: '10', id: 'trend-10', type: 'social' });
  // placeShapeAt(0.584, 0.382, 'triangle', { label: '11', id: 'trend-11', type: 'social' });
  // placeShapeAt(0.497, 0.355, 'circle', { label: '12', id: 'trend-12', type: 'technology' });
  // placeShapeAt(0.453, 0.375, 'triangle', { label: '13', id: 'trend-13', type: 'social' });
  // placeShapeAt(0.667, 0.594, 'circle', { label: '14', id: 'trend-14', type: 'technology' });
  // placeShapeAt(0.639, 0.239, 'circle', { label: '15', id: 'trend-15', type: 'technology' });
  // placeShapeAt(0.781, 0.471, 'triangle', { label: '16', id: 'trend-16', type: 'social' });
  // placeShapeAt(0.359, 0.708, 'triangle', { label: '17', id: 'trend-17', type: 'social' });
  // placeShapeAt(0.486, 0.778, 'triangle', { label: '18', id: 'trend-18', type: 'social' });
  // placeShapeAt(0.641, 0.713, 'triangle', { label: '19', id: 'trend-19', type: 'social' });
  // placeShapeAt(0.733, 0.640, 'triangle', { label: '20', id: 'trend-20', type: 'social' });
  // placeShapeAt(0.751, 0.353, 'triangle', { label: '21', id: 'trend-21', type: 'social' });
  // placeShapeAt(0.754, 0.561, 'triangle', { label: '22', id: 'trend-22', type: 'social' });
  // placeShapeAt(0.399, 0.423, 'triangle', { label: '23', id: 'trend-23', type: 'social' });
  // placeShapeAt(0.436, 0.461, 'circle', { label: '24', id: 'trend-24', type: 'technology' });
  // placeShapeAt(0.434, 0.305, 'triangle', { label: '25', id: 'trend-25', type: 'social' });
  // placeShapeAt(0.313, 0.292, 'circle', { label: '26', id: 'trend-26', type: 'technology' });
  // placeShapeAt(0.476, 0.559, 'circle', { label: '27', id: 'trend-27', type: 'technology' });
  // placeShapeAt(0.568, 0.501, 'circle', { label: '28', id: 'trend-28', type: 'technology' });
  // placeShapeAt(0.376, 0.341, 'triangle', { label: '29', id: 'trend-29', type: 'social' });
  // placeShapeAt(0.328, 0.449, 'triangle', { label: '30', id: 'trend-30', type: 'social' });
  // placeShapeAt(0.576, 0.292, 'circle', { label: '31', id: 'trend-31', type: 'technology' });
  // placeShapeAt(0.698, 0.413, 'circle', { label: '32', id: 'trend-32', type: 'technology' });
  // placeShapeAt(0.756, 0.418, 'circle', { label: '33', id: 'trend-33', type: 'technology' });
  // placeShapeAt(0.449, 0.203, 'circle', { label: '34', id: 'trend-34', type: 'technology' });
  // placeShapeAt(0.791, 0.527, 'circle', { label: '35', id: 'trend-35', type: 'technology' });
  // placeShapeAt(0.764, 0.604, 'circle', { label: '36', id: 'trend-36', type: 'technology' });
  // placeShapeAt(0.326, 0.795, 'circle', { label: '37', id: 'trend-37', type: 'technology' });
  // placeShapeAt(0.556, 0.595, 'circle', { label: '38', id: 'trend-38', type: 'technology' });
  // placeShapeAt(0.718, 0.333, 'circle', { label: '39', id: 'trend-39', type: 'technology' });
  // placeShapeAt(0.861, 0.507, 'circle', { label: '40', id: 'trend-40', type: 'technology' });
  // placeShapeAt(0.542, 0.684, 'circle', { label: '41', id: 'trend-41', type: 'technology' });
  // placeShapeAt(0.613, 0.817, 'circle', { label: '42', id: 'trend-42', type: 'technology' });
  // placeShapeAt(0.472, 0.617, 'circle', { label: '43', id: 'trend-43', type: 'technology' });
  // placeShapeAt(0.474, 0.825, 'circle', { label: '44', id: 'trend-44', type: 'technology' });
  // placeShapeAt(0.627, 0.450, 'circle', { label: '45', id: 'trend-45', type: 'technology' });
  // placeShapeAt(0.529, 0.433, 'circle', { label: '46', id: 'trend-46', type: 'technology' });
  // placeShapeAt(0.688, 0.452, 'circle', { label: '47', id: 'trend-47', type: 'technology' });
  // placeShapeAt(0.407, 0.336, 'circle', { label: '48', id: 'trend-48', type: 'technology' });



  window.addEventListener('load', () => {
    loadAndPlaceTrends();
  });



  // Just a test for custom dot
  // placeShapeAt(0.5, 0.4, 'circle', {
  //   label: 'Generative AI',
  //   id: 'trend-1',
  //   type: 'technology',
  //   impact: 'highest',
  //   time: '0-3'
  // });
});

