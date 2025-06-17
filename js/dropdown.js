document.addEventListener("DOMContentLoaded", () => {
    const filterBtn = document.querySelector(".filter-main-btn");
    const dropdown = document.getElementById("filter-dropdown");
  
    filterBtn.addEventListener("click", () => {
      dropdown.classList.toggle("hidden");
    });
  
    const filterButtons = document.querySelectorAll(".filter-btn");
  
    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        const type = button.dataset.filterType;
  
        if (type === "type") {
          const wasSelected = button.classList.contains("selected");
          document.querySelectorAll('.filter-btn[data-filter-type="type"]').forEach(btn => {
            btn.classList.remove("selected");
          });
          if (!wasSelected) button.classList.add("selected");
        } else {
          button.classList.toggle("selected");
        }
      });
    });
  
    const showResultsBtn = document.querySelector(".show-results-btn");
    showResultsBtn.addEventListener("click", () => {
      dropdown.classList.add("hidden");
    });
  });
