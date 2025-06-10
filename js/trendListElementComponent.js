export function createTrendComponentHTML(trend) {
    const id = `trend-${trend.Id}`;
    const type = trend.Label?.toLowerCase() || '';
    const impact = trend.Impact?.toLowerCase() || '';
    const time = trend.Timeframe?.toLowerCase() || '';
    const name = trend.Name;
    const description = trend.Description;
  
    return `
      <div class="component" data-id="${id}" data-type="${type}" data-impact="${impact}" data-time="${time}">
        <div class="title-div" data-type="${type}">
          <h2 class="trend-name">${name}</h2>
        </div>
        <p class="trend-text">${description}</p>
        <h5 class="impact" data-impact="${impact}">${impact} impact</h5>
        <h5 class="time">${trend.Timeframe}</h5>
      </div>
    `;
  }