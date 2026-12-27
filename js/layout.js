// Shared header, menu and footer: edit them here once for every page.
document.querySelector("#site-header").outerHTML = `
<header>
      <h1>Open Math Texts</h1>
      <p>Free college mathematics textbooks, taught through the problems that made the subject.</p>
      <nav>
  <a href="index.html#books">Books</a>
  <a href="index.html#students">Students</a>
  <a href="index.html#instructors">Instructors</a>
  <a href="index.html#readers">Independent readers</a>
  <a href="triumphs.html">TRIUMPHS</a>
  <a href="index.html#about">Authors</a>
</nav>
    </header>`;
document.querySelector("#site-footer").outerHTML = `
<footer>
      <p>
        <a class="" href="mailto:budboman@gmail.com,Robert.Rogers@fredonia.edu"
          >Report an error or contact the authors</a
        >
      </p>
      <p>Free to read. Reuse and adaptation follow each book’s Creative Commons license.</p>
    </footer>`;

// Any link that leads to another page opens in a new tab.
// Jumps within the current page, and email links, behave normally.
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("a[href]").forEach((link) => {
  const href = link.getAttribute("href");
  const [page] = href.split("#");
  if (page === "" || href.startsWith("mailto:")) return;
  if (page === here) {
    link.setAttribute("href", href.slice(page.length) || "#");
    return;
  }
  link.target = "_blank";
  link.rel = "noopener";
});

// The menu arrives after the page loads, so repeat any jump such as #about.
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
