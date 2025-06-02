const components = document.querySelectorAll('.component');

let currentlyHighlighted = null;
let timeout = null;

const observer = new IntersectionObserver(
  (entries) => {
    let visibleEntries = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

    if (visibleEntries.length > 0) {
      const topComponent = visibleEntries[0].target;

      if (currentlyHighlighted !== topComponent) {
        if (currentlyHighlighted) {
          clearTimeout(timeout);
          currentlyHighlighted.classList.remove('highlight');


          const previousId = currentlyHighlighted.getAttribute('data-id');
          const prevRadar = document.querySelector(`.shape[data-id="${previousId}"]`);
          if (prevRadar) prevRadar.classList.remove('shape-highlight');
        }

        currentlyHighlighted = topComponent;
        topComponent.classList.add('highlight');

        const currentId = topComponent.getAttribute('data-id');
        const radarDot = document.querySelector(`.shape[data-id="${currentId}"]`);
        if (radarDot) radarDot.classList.add('shape-highlight');

        timeout = setTimeout(() => {
          topComponent.classList.remove('highlight');
          currentlyHighlighted = null;

          if (radarDot) radarDot.classList.remove('shape-highlight');
        }, 5000);
      }
    }
  },
  {
    root: null, // viewport
    threshold: 0.6
  }
);

components.forEach(component => observer.observe(component));
