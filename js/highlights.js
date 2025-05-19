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
        }

        currentlyHighlighted = topComponent;
        topComponent.classList.add('highlight');

        // Remove highlight after 3 seconds
        timeout = setTimeout(() => {
          topComponent.classList.remove('highlight');
          currentlyHighlighted = null;
        }, 3000);
      }
    }
  },
  {
    root: null, // viewport
    threshold: 0.6
  }
);

components.forEach(component => observer.observe(component));
