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
      }
    }
  },
  {
    root: null, // viewport
    threshold: 0.6
  }
);

document.addEventListener("DOMContentLoaded", () => {
  const components = document.querySelectorAll(".component");

  components.forEach(component => {
    component.addEventListener("click", () => {
      showPopup(); // This will load and display your pop_up.html
    });
  });
});

components.forEach(component => observer.observe(component));
