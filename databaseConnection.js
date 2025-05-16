async function getTrends() {
    try {
      const response = await fetch('http://34.32.202.183:3000/trends');

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const trends = await response.json();

      console.log("✅ Backend response:", trends);

      return trends;
    } catch (error) {
      console.error("❌ Failed to fetch trends:", error);
      return [];
    }
  }

  getTrends().then(trends => {
    const list = document.getElementById('trend-list');
    trends.forEach(trend => {
      const li = document.createElement('li');
      li.textContent = `${trend.Name} (${trend.Type}) - ${trend.Impact}`;
      list.appendChild(li);
    });
  });