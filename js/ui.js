export function showLoading() {
    const loading = document.getElementById("loading");
    const movieContainer = document.getElementById("movieContainer");

    movieContainer.innerHTML = "";
    loading.classList.remove("hidden");
}

export function hideLoading() {
    document.getElementById("loading").classList.add("hidden");
}

export function showError(message) {
    const errorMessage = document.getElementById("errorMessage");

    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
}

export function hideError() {
    const errorMessage = document.getElementById("errorMessage");

    errorMessage.textContent = "";
    errorMessage.classList.add("hidden");
}

export function displayMovies(movies, searchTerm) {
    const movieContainer = document.getElementById("movieContainer");
    const resultsHeading = document.getElementById("resultsHeading");

    resultsHeading.textContent = `Results for "${searchTerm}"`;

    movieContainer.innerHTML = movies
        .map(({
            Title,
            Year,
            Poster,
            Type,
            imdbRating,
            Genre,
            Runtime,
            Director
        }) => {

            const posterSrc = Poster && Poster !== "N/A"
                ? Poster
                : "https://placehold.co/300x420?text=No+Poster";

            return `
                <div class="movie-card">
                    <img
                        src="${posterSrc}"
                        alt="${Title} poster"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/300x420?text=No+Poster';"
                    >

                    <div class="movie-info">
                        <h3>${Title}</h3>

                        <p class="movie-year">${Year} · ${Type}</p>
                         <p class="movie-rating">
                            ⭐ ${imdbRating && imdbRating !== "N/A"
                                ? imdbRating + "/10"
                                : "Not rated"}
                                </p>

                        ${Genre && Genre !== "N/A" ? `
                            <p><strong>Genre:</strong> ${Genre}</p>
                        ` : ""}

                        ${Runtime && Runtime !== "N/A" ? `
                            <p><strong>Runtime:</strong> ${Runtime}</p>
                        ` : ""}

                        ${Director && Director !== "N/A" ? `
                            <p><strong>Director:</strong> ${Director}</p>
                        ` : ""}
                    </div>
                </div>
            `;
        })
        .join("");
}

export function clearMovies() {
    document.getElementById("movieContainer").innerHTML = "";
}