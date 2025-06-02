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
}


  div.setAttribute('data-label', options.label || `(${xRatio.toFixed(2)}, ${yRatio.toFixed(2)})`);
  container.appendChild(div);
}


window.addEventListener('load', () => {
  placeShapeAt(0.4, 0.4, 'circle', { id: 'trend-4' });

  placeShapeAt(0.3, 0.2, 'triangle', { label: 'Humanoids', id: 'trend-2' });

  placeShapeAt(0.3, 0.6, 'circle', { label: 'Labour Shortage', id: 'trend-3' });

  placeShapeAt(0.6, 0.6, 'triangle', { id: 'trend-5' });

  placeShapeAt(0.45, 0.35, 'triangle', { label: 'Net Zero', id: 'trend-7' });

  placeShapeAt(0.55, 0.35, 'triangle', { label: 'Spacial Constraints', id: 'trend-6' });

  // Just a test for custom dot
  placeShapeAt(0.5, 0.4, 'circle', {
    label: 'Generative AI',
    id: 'trend-1',
    type: 'social',
  });
});
