import { createTrendComponentHTML } from './trendListElementComponent.js';
import { activateHighlightsAndPopups } from './highlights.js';
import { Trend } from './trend.js';


export async function getTrends() {
  try {
    const response = await fetch('http://34.32.202.183:3000/trends');
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error("❌ Failed to fetch trends:", err);
    return [];
  }
}


getTrends().then(trends => {
  const listContainer = document.getElementById('trend-list');
  listContainer.innerHTML = trends.map(createTrendComponentHTML).join('');

  trends.forEach(trendData => {
    const trend = new Trend(trendData);
    // trend.displayInfo();
  
    // ✅ Log shape to console
    console.log("Placing shape:", trend.shape);
  
    
  });

  // Wait for the DOM to render
  setTimeout(() => {
    activateHighlightsAndPopups();
  }, 0);
});