// Turns each timeline circle into a link, using the first address in that entry's menu,
// so every address is written only once (in data/timeline-menus.js).
document.querySelectorAll("ol.tl li").forEach((item) => {
  const source = item.querySelector(".menu a");
  const circle = document.createElement(source ? "a" : "span");
  circle.className = source ? "node" : "node empty";
  if (source) {
    const label = item.querySelector("button.when").textContent.replace(/\s+/g, " ").trim();
    circle.href = source.href;
    circle.target = "_blank";
    circle.rel = "noopener";
    circle.title = "Open the textbook section: " + label;
    circle.setAttribute("aria-label", circle.title);
  }
  item.classList.add("has-node");
  item.prepend(circle);
});
