export function createTrendComponentHTML(trend) {
  const id = `trend-${trend.Id}`;
  const type = trend.Label?.toLowerCase() || '';
  const impact = trend.Impact?.toLowerCase() || '';
  const time = trend.Timeframe?.toLowerCase() || '';
  const name = trend.Name;
  const description = trend.Description;

  return `
    <div class="component" 
         data-id="${id}" 
         data-type="${type}" 
         data-impact="${impact}" 
         data-time="${time}"
         data-trend='${JSON.stringify(trend).replace(/'/g, "&apos;")}'
         onclick="handleTrendClick(this)">
      <div class="title-div" data-type="${type}">
        <h2 class="trend-name">${name}</h2>
      </div>
      <p class="trend-text">${description}</p>
      <h5 class="impact" data-impact="${impact}">${impact}</h5>
      <h5 class="time">${trend.Timeframe}</h5>
    </div>
  `;
}

export function handleTrendClick(element) {
  const trendJson = element.getAttribute("data-trend").replace(/&apos;/g, "'");
  const trend = JSON.parse(trendJson);
  showPopup(trend); // Make sure showPopup is also imported or in the global scope
}

// Expose to global scope so inline onclick works
window.handleTrendClick = handleTrendClick;