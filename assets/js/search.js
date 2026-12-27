const search = document.querySelector(".journal-search");
const input = document.querySelector("#query");
const status = document.querySelector("#search-status");

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

const posts = Array.from(document.querySelectorAll("#search-results li"), (row) => ({
  row,
  text: normalize(`${row.querySelector("a").textContent} ${row.dataset.search}`),
}));

function filterPosts() {
  const query = normalize(input.value).trim();
  const terms = query ? query.split(/\s+/) : [];
  let matches = 0;

  for (const { row, text } of posts) {
    const match = terms.every((term) => text.includes(term));
    row.hidden = !match;
    if (match) matches += 1;
  }

  status.textContent = matches === 1 ? "1 post found." : `${matches} posts found.`;
}

input.addEventListener("input", filterPosts);
filterPosts();
search.hidden = false;
