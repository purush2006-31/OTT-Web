const searchInput = document.getElementById("searchInput");
const results = document.getElementById("searchResults");

function displayMovies(movieList) {
    results.innerHTML = "";

    if (movieList.length === 0) {
        results.innerHTML = "<h2>No Results Found</h2>";
        return;
    }

    movieList.forEach(movie => {
        results.innerHTML += `
            <div class="movie-card" onclick="openDetails(${movie.id})">
                <img src="${movie.image}" alt="${movie.title}">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <p>⭐ ${movie.rating}</p>
                    <p>${movie.genre}</p>
                    <p>${movie.type}</p>
                </div>
            </div>
        `;
    });
}

// Display all movies initially
displayMovies(movies);

// Search while typing
searchInput.addEventListener("input", function () {

    console.log(searchInput.value);


    const text = searchInput.value.toLowerCase().trim();

    const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(text)
    );

    displayMovies(filtered);
});

// Needed because this page doesn't load app.js
function openDetails(id) {
    localStorage.setItem("selectedMovie", id);
    window.location.href = "details.html";
}