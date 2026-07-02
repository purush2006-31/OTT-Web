const ids = JSON.parse(localStorage.getItem("myList")) || [];

const container = document.getElementById("myListContainer");

const myMovies = movies.filter(movie => ids.includes(movie.id));

if(myMovies.length === 0){

container.innerHTML = "<h2>Your My List is Empty.</h2>";

}else{

myMovies.forEach(movie=>{

container.innerHTML += `

<div class="movie-card">

<img src="${movie.image}" alt="${movie.title}">

<div class="movie-info">

<h3>${movie.title}</h3>

<p>⭐ ${movie.rating}</p>

<p>${movie.genre}</p>

<button onclick="removeMovie(${movie.id})">
Remove
</button>

</div>

</div>

`;

});

}

function removeMovie(id){

let list = JSON.parse(localStorage.getItem("myList")) || [];

list = list.filter(movieId => movieId !== id);

localStorage.setItem("myList", JSON.stringify(list));

location.reload();

}