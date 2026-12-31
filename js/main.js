import { searchMovies, getMovieDetails } from "./api.js";

import {
    showLoading,
    hideLoading,
    showError,
    hideError,
    displayMovies,
    clearMovies
} from "./ui.js";


const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const homeLink = document.getElementById("homeLink");

homeLink.addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


async function handleSearch() {

    const searchTerm = searchInput.value.trim();

    hideError();
    clearMovies();

    if (searchTerm === "") {
        showError("Please enter a movie name.");
        return;
    }

    try {
        searchBtn.disabled = true;
        showLoading();

        const movies = await searchMovies(searchTerm);
        
        if (!movies || movies.length === 0) {
            throw new Error("No movies found!");
        }

        const detailedMovies = await Promise.all(
            movies.map(movie => getMovieDetails(movie.imdbID))
        );

        displayMovies(detailedMovies, searchTerm);
        document.getElementById("resultsHeading").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        showError(error.message);

    } finally {
        hideLoading();
        searchBtn.disabled = false;
    }
}


searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleSearch();
});