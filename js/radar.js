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

  div.setAttribute('data-label', options.label || `(${xRatio.toFixed(2)}, ${yRatio.toFixed(2)})`);
  container.appendChild(div);
}


window.addEventListener('load', () => {
  placeShapeAt(0.4, 0.4, 'circle');

  placeShapeAt(0.3, 0.2, 'triangle');

  placeShapeAt(0.34, 0.74, 'circle');

  placeShapeAt(0.6, 0.8, 'triangle');

  // Just a test for custom dot
  placeShapeAt(0.5, 0.6, 'circle', {
    color: '#33e',
    size: 20,
    label: 'Custom point!'
  });
});
