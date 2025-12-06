const radios = document.querySelectorAll(".toggle");
const areas = document.querySelectorAll(".expand-area");
const boxes = document.querySelectorAll(".box");

radios.forEach(radio => {
    radio.addEventListener("change", () => {
        // Close all expanded sections
        areas.forEach(a => a.classList.remove("active"));
        
        // Remove selected-box class from all boxes
        boxes.forEach(b => b.classList.remove("selected-box"));

        // Expand the selected one
        const target = document.getElementById(radio.dataset.target);
        target.classList.add("active");
        
        // Add selected-box class to the parent box
        const parentBox = radio.closest(".box");
        parentBox.classList.add("selected-box");
    });
});
