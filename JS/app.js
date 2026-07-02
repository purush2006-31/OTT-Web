// HOME PAGE

if(document.getElementById("trending")){

displayMovies("Trending","trending");

displayMovies("Popular","popular");

displayMovies("Recommended","recommended");

}

function displayMovies(category,containerId){

const container=document.getElementById(containerId);

const filtered=movies.filter(movie=>movie.category===category);

container.innerHTML="";

filtered.forEach(movie=>{

container.innerHTML+=`

<div class="movie-card" onclick="openDetails(${movie.id})">

<img src="${movie.image}">

<div class="movie-info">

<h3>${movie.title}</h3>

<p>⭐ ${movie.rating}</p>

<p>${movie.genre}</p>

</div>

</div>

`;

});

}

// MOVIES PAGE

if(document.getElementById("moviePage")){

const container=document.getElementById("moviePage");

const onlyMovies=movies.filter(movie=>movie.type==="Movie");

onlyMovies.forEach(movie=>{

container.innerHTML+=`

<div class="movie-card" onclick="openDetails(${movie.id})">


<img src="${movie.image}">

<div class="movie-info">

<h3>${movie.title}</h3>

<p>⭐ ${movie.rating}</p>

<p>${movie.genre}</p>

</div>

</div>

`;

});

}

// TV SHOW PAGE

if(document.getElementById("tvPage")){

const container=document.getElementById("tvPage");

const onlyTV=movies.filter(movie=>movie.type==="TV Show");

onlyTV.forEach(movie=>{

container.innerHTML+=`

<div class="movie-card" onclick="openDetails(${movie.id})">

<img src="${movie.image}">

<div class="movie-info">

<h3>${movie.title}</h3>

<p>⭐ ${movie.rating}</p>

<p>${movie.genre}</p>

</div>

</div>

`;

});

}
function openDetails(id){
    localStorage.setItem("selectedMovie", id);
    window.location.href = "details.html";
}
function displayContinueWatching() {

    const ids =
        JSON.parse(localStorage.getItem("continueWatching")) || [];

    const container =
        document.getElementById("continueWatching");

    if (!container) return;

    container.innerHTML = "";

    const watchList = ids
        .map(id => movies.find(movie => movie.id === id))
        .filter(Boolean);

    watchList.forEach(movie => {

        container.innerHTML += `

        <div class="movie-card"
             onclick="openDetails(${movie.id})">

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

displayContinueWatching();
window.onload=function(){

document.getElementById("loader").style.display="none";

}