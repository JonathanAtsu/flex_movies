const API_KEY = "8b4842cf";
const moviesGrid = document.getElementById("moviesGrid");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultsInfo = document.getElementById("resultsInfo");

let currentMovies = [];

async function fetchMovies(term) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(term)}`
  );
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "No results");
  return data.Search;
}

function sortMovies(movies, filter) {
  const list = [...movies];
  const year = (m) => parseInt(m.Year, 10) || 0;

  switch (filter) {
    case "a-z":    return list.sort((a, b) => a.Title.localeCompare(b.Title));
    case "z-a":    return list.sort((a, b) => b.Title.localeCompare(a.Title));
    case "newest": return list.sort((a, b) => year(b) - year(a));
    case "oldest": return list.sort((a, b) => year(a) - year(b));
    default:       return list;
  }
}

function renderMovies(movies) {
  moviesGrid.innerHTML = movies
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "./my-poster.png";
      return `
        <div class="movie-card">
          <img
            class="movie-card__img"
            src="${poster}"
            alt="${movie.Title} poster"
            onerror="this.onerror = null; this.src='./my-poster.png'"
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`;
    })
    .join("");
}

function setResultsInfo(term) {
  const label = document.createElement("span");
  label.textContent = "Showing: ";
  resultsInfo.replaceChildren(label, document.createTextNode(term));
}

async function main(term = "marvel") {
  setResultsInfo(term);
  moviesGrid.innerHTML = "<p>Loading...</p>";

  try {
    moviesGrid.innerHTML = [1,2,3,4,5,6,7,8,9,10].map((items) => 
    
      `
      <div class="loading-card">
            <div class="loading-img"></div>
            <div class="loading-title"></div>
            <div class="loading-year"></div>
          </div>
      `
    ).join("") 
    ;

    
    currentMovies = await fetchMovies(term);
    
    renderMovies(sortMovies(currentMovies, sortSelect.value));
  } catch (err) {
    currentMovies = [];
    moviesGrid.innerHTML = `<p>${err.message}</p>`;
  } 
}

// Search: runs on button click or Enter
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const term = searchInput.value.trim();
  if (term) main(term); else main();
});

sortSelect.addEventListener("change", () => {
  renderMovies(sortMovies(currentMovies, sortSelect.value));
});

main(); 