// http://www.omdbapi.com/?i=tt3896198&apikey=8b4842cf&s=marvel
async function main(filter){
    const marvel = await fetch("http://www.omdbapi.com/?apikey=8b4842cf&s=marvel")
    const marvelData = await marvel.json()
    const movieWrapper = document.querySelector(".movies-grid")
    console.log (marvelData)
    //  SORT //
        if (filter === "a-z"){
         marvelData.Search.sort((a ,b ) => a.Title.localeCompare(b.Title))

        }else if(filter === "z-a"){
            marvelData.Search.sort((a ,b ) => b.Title.localeCompare(a.Title))  
        }else if (filter === "newest"){
           marvelData.Search.sort((a ,b ) => b.Year.localeCompare(a.Year))  
        }else if (filter === "oldest"){
           marvelData.Search.sort((a ,b ) => a.Year.localeCompare(b.Year))  
        }
          
    const movieHTML = marvelData.Search.map(moviePost =>  `
        <div class="movie-card">
            <img
            class="movie-card__img"
            src=" ${moviePost.Poster}"
            alt=""
            onerror="this.onerror = null; this.src ='./my-poster.png'"
            />
            <h2 class="movie-card__title">${moviePost.Title}</h2>
            <p class="movie-card__year">${moviePost.Year}</p>
        </div>
    `).join("")
     console.log(movieHTML)
     
     
     
     
        
        
    movieWrapper.innerHTML = movieHTML
}
main()
