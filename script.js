// https://www.omdbapi.com/?i=tt3896198&apikey=8b4842cf&s=marvel
const movieSearch = document.getElementById("searchInput")
const movieWrapper = document.querySelector(".movies-grid")
const API_KEY = "8b4842cf"

let movies = []
let sortedMovies = []
async function loadMovies() {
  const searchText = movieSearch.value.trim()
  const title = searchText || "Marvel"
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}`

  const response = await fetch(url)
  const data = await response.json()
  movies = data.Search ?? []
  main()
}

function main(filter) {
  sortedMovies = [...movies]

  if (filter === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title))
  } else if (filter === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title))
  } else if (filter === "newest") {
    sortedMovies.sort((a, b) => b.Year.localeCompare(a.Year))
  } else if (filter === "oldest") {
    sortedMovies.sort((a, b) => a.Year.localeCompare(b.Year))
  }

 showMovies(sortedMovies)
}

function searchMovies(movieList, text) {
  const searchText = text.trim().toLowerCase()

  return movieList.filter(movie => {
    return movie.Title.toLowerCase().includes(searchText)
  })
}

function updateSearch() {
  const matches = searchMovies(sortedMovies, movieSearch.value)
  showMovies(matches)
}

function showMovies(movieList) {
  const movieHTML = movieList.map(moviePost => `
    <div class="movie-card">
      <img
        class="movie-card__img"
        src="${moviePost.Poster}"
        alt=""
        onerror="this.onerror = null; this.src = './assets/my-poster.png'"
      />
      <h2 class="movie-card__title">${moviePost.Title}</h2>
      <p class="movie-card__year">${moviePost.Year}</p>
    </div>
  `).join("")

  movieWrapper.innerHTML = movieHTML
}
movieSearch.addEventListener("input", loadMovies)


loadMovies()