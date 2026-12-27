// 1. Fills each timeline menu from data/timeline-menus.js.
// 2. Places each menu just under its date. The browser's "popover" feature handles
//    opening, and closing on an outside click or the Escape key.
const entries = {};
let current = null;
for (const raw of (window.TIMELINE_MENUS || "").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue; // blank line or comment
  const heading = line.match(/^\[(.+)\]$/);
  if (heading) current = entries[heading[1].trim()] = [];
  else if (current) current.push(line);
}

document.querySelectorAll(".menu").forEach((menu) => {
  const lines = entries[menu.id.replace("menu-", "")] || [];
  for (const line of lines.length ? lines : ["Place topic/question here."]) {
    // "Text | address": split at the last bar. With no address, show the text alone.
    const bar = line.lastIndexOf("|");
    const text = bar < 0 ? line : line.slice(0, bar).trim();
    const address = bar < 0 ? "" : line.slice(bar + 1).trim();
    const row = document.createElement("p");
    if (/^https?:\/\//.test(address)) {
      const link = document.createElement("a");
      link.href = address;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = text;
      row.append(link);
    } else {
      row.textContent = text;
    }
    menu.append(row);
  }

  const button = document.querySelector(`[popovertarget="${menu.id}"]`);
  menu.addEventListener("toggle", (event) => {
    if (event.newState !== "open") return;
    const box = button.getBoundingClientRect();
    const room = document.documentElement.clientWidth - menu.offsetWidth - 8;
    menu.style.left = Math.max(8, Math.min(box.left, room)) + window.scrollX + "px";
    menu.style.top = box.bottom + window.scrollY + 4 + "px";
  });
});

// Close an open menu when its timeline is scrolled sideways, so it is not left behind.
document.querySelectorAll("ol.tl").forEach((list) => {
  list.addEventListener("scroll", () => list.querySelector(".menu:popover-open")?.hidePopover());
});
