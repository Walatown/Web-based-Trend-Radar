let currentlyHighlighted = null;
let timeout = null;

const observer = new IntersectionObserver(
  (entries) => {
    const visibleEntries = entries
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
    root: null,
    threshold: 1.0
  }
);

export function activateHighlightsAndPopups() {
  const components = document.querySelectorAll('.component');

  if (components.length === 0) {
    console.warn('⚠️ No components found to observe');
    return;
  }

  components.forEach(component => {
    observer.observe(component);

    component.addEventListener("click", () => {
      if (typeof showPopup === "function") {
        showPopup();
      }
    });
  });

  console.log(`✅ Observing ${components.length} components`);
}