// Adds a slider under each timeline and keeps it in step with scrolling.
document.querySelectorAll("ol.tl").forEach((list) => {
  const slider = document.createElement("input");
  slider.type = "range";
  slider.className = "slider";
  slider.min = 0;
  slider.value = 0;
  slider.setAttribute("aria-label", "Scroll timeline: " + list.parentElement.querySelector("h2").textContent);
  list.after(slider);

  // Hide the slider when the whole timeline already fits.
  const resize = () => {
    slider.max = list.scrollWidth - list.clientWidth;
    slider.hidden = slider.max <= 0;
    slider.value = list.scrollLeft;
  };
  slider.addEventListener("input", () => (list.scrollLeft = slider.value));
  list.addEventListener("scroll", () => (slider.value = list.scrollLeft));
  window.addEventListener("resize", resize);
  resize();
});
