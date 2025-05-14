function placeShape(adoption, impact, shape) {
  const container = document.getElementById('shape-container');
  const containerRect = container.getBoundingClientRect();
  const centerX = containerRect.width / 2;
  const centerY = containerRect.height / 2;
  const maxRadius = containerRect.width / 2;

  const normalizedAdoption = Math.min(Math.max(adoption, 0), 10);

  const angleDeg = (normalizedAdoption / 10) * 270;
  const angleRad = (angleDeg - 180) * Math.PI / 180;

  const impactMap = {
    veryhigh: maxRadius * 0.20,
    high: maxRadius * 0.37,
    medium: maxRadius * 0.55,
    low: maxRadius * 0.70,
  };
  const radius = impactMap[impact.toLowerCase()] || maxRadius * 0.5;

  const x = centerX + radius * Math.cos(angleRad);
  const y = centerY + radius * Math.sin(angleRad);

  const div = document.createElement('div');
  div.classList.add('shape', shape.toLowerCase());
  div.style.left = `${x}px`;
  div.style.top = `${y}px`;
  div.setAttribute('data-label', `${adoption}y, ${impact}`);

  container.appendChild(div);
}


placeShape(0.2, 'low', 'circle');
placeShape(2, 'medium', 'circle');
placeShape(4, 'high', 'triangle');
placeShape(6, 'veryHigh', 'circle');
placeShape(8.4, 'low', 'triangle');
placeShape(9.4, 'veryHigh', 'circle');
placeShape(10.2, 'low', 'triangle');
placeShape(12.0, 'medium', 'circle');
