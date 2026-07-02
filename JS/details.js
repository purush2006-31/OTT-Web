const id = Number(localStorage.getItem("selectedMovie"));

const movie = movies.find(m => m.id === id);
let continueWatching =
    JSON.parse(localStorage.getItem("continueWatching")) || [];

continueWatching = continueWatching.filter(id => id !== movie.id);

continueWatching.unshift(movie.id);

if (continueWatching.length > 10) {
    continueWatching.pop();
}

localStorage.setItem(
    "continueWatching",
    JSON.stringify(continueWatching)
);

const container = document.getElementById("detailsContainer");

if(movie){

container.innerHTML = `

<div class="details-card">

<img src="${movie.image}" alt="${movie.title}">

<div class="details-info">

<h1>${movie.title}</h1>

<p><strong>⭐ Rating:</strong> ${movie.rating}</p>

<p><strong>🎭 Genre:</strong> ${movie.genre}</p>

<p><strong>⏱ Duration:</strong> ${movie.duration}</p>

<p><strong>👥 Cast:</strong> ${movie.cast}</p>

<p>${movie.description}</p>

<br>

<a href="${movie.trailer}" target="_blank">
<button>▶ Watch Trailer</button>
</a>

<button onclick="addToMyList(${movie.id})">
❤️ Add to My List
</button>

<button onclick="history.back()">
⬅ Back
</button>

</div>

</div>

`;

}
function addToMyList(id){

let myList = JSON.parse(localStorage.getItem("myList")) || [];

if(!myList.includes(id)){

myList.push(id);

localStorage.setItem("myList", JSON.stringify(myList));

alert("Movie added successfully!");

}else{

alert("Movie already exists in My List.");

}

}