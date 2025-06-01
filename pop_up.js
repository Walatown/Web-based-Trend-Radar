function showPopup() {
  let popup = document.getElementById("popup-overlay");

  if (popup) {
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

      // Attach close button AFTER insert
      const closeBtn = popupElement.querySelector(".popup-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          console.log("Close button clicked");
          popupElement.classList.add("popup-hidden");
          document.body.style.overflow = "";
        });
      } else {
        console.warn("Close button not found");
      }

      popupElement.classList.remove("popup-hidden");
      document.body.style.overflow = "hidden";
    })
    .catch(err => {
      console.error("Failed to load popup:", err.message);
    });
}