const container = document.getElementById("categoryMovies");

function displayCategory(data){

container.innerHTML="";

data.forEach(movie=>{

container.innerHTML+=`

<div class="movie-card">

<img src="${movie.image}" alt="${movie.title}">

<div class="movie-info">

<h3>${movie.title}</h3>

<p>⭐ ${movie.rating}</p>

<p>${movie.genre}</p>

</div>

</div>

`;

});

}

displayCategory(movies);

function filterMovies(genre){

if(genre==="All"){

displayCategory(movies);

return;

}

const filtered = movies.filter(movie=>movie.genre===genre);

displayCategory(filtered);

}