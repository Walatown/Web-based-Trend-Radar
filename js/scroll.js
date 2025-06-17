document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.querySelector('.list-container');
    const svg = document.getElementById('intro-svg');
    const trendList = document.getElementById('list-and-filters');
  
    if (!listContainer || !svg || !trendList) return;
  
    listContainer.addEventListener('scroll', () => {
      if (listContainer.scrollTop > 100) {
        svg.style.opacity = '0';
        trendList.classList.add('visible');
      } else {
        svg.style.opacity = '1';
        trendList.classList.remove('visible');
      }
    });
  });