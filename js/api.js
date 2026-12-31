const API_KEY = "fae7e238";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(searchTerm) {

    const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
        throw new Error(data.Error || "No movies found.");
    }

    return data.Search;
}

export async function getMovieDetails(imdbID) {

    const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=short`
    );

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
        throw new Error(data.Error || "Unable to fetch movie details.");
    }

    return data;
}