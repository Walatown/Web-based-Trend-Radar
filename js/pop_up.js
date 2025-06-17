function showPopup(trend) {
  const fillPopupContent = (popupElement) => {
    popupElement.querySelector(".popup-title-text").textContent = trend.Name || "No Name";
    popupElement.querySelector(".popup-description").textContent = trend.Description || "No description";

    const categories = popupElement.querySelector(".popup-categories");
    categories.innerHTML = ''; // Clear previous tags

    if (trend.Impact) {
      const impactTag = document.createElement("span");
      impactTag.className = "category-tag impact-tag";
      impactTag.textContent = trend.Impact;
      categories.appendChild(impactTag);
    }

    if (trend.Timeframe) {
      const timeTag = document.createElement("span");
      timeTag.className = "category-tag";
      timeTag.textContent = trend.Timeframe;
      categories.appendChild(timeTag);
    }

    if (trend.Label) {
      const labelTag = document.createElement("span");
      labelTag.className = "category-tag";
      labelTag.textContent = trend.Label;
      categories.appendChild(labelTag);
    }
  };

  let popup = document.getElementById("popup-overlay");

  if (popup) {
    fillPopupContent(popup);
    popup.classList.remove("popup-hidden");
    document.body.style.overflow = "hidden";
    return;
  }

  fetch("pop_up.html")
    .then(res => res.text())
    .then(html => {
      const temp = document.createElement("div");
      temp.innerHTML = html.trim();
      const popupElement = temp.querySelector("#popup-overlay");
      if (!popupElement) throw new Error("Popup content not found");

      document.body.appendChild(popupElement);
      fillPopupContent(popupElement);

      const closeBtn = popupElement.querySelector(".popup-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          popupElement.classList.add("popup-hidden");
          document.body.style.overflow = "";
        });
      }

      popupElement.classList.remove("popup-hidden");
      document.body.style.overflow = "hidden";
    })
    .catch(err => {
      console.error("Failed to load popup:", err.message);
    });
}