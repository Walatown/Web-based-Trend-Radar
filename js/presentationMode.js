document.addEventListener('DOMContentLoaded', function() {
    const openBtn = document.getElementById('open-overview');
    const closeBtn = document.getElementById('close-overview');
    const modal = document.getElementById('radar-modal');

    // Open the modal when "Overview" is clicked
    openBtn.addEventListener('click', function() {
      modal.style.display = 'block';
    });

    // Close the modal when the "×" is clicked
    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });

    // Also close if user clicks outside the modal content area
    window.addEventListener('click', function(event) {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    });
  });