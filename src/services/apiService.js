import Axios from "axios"

const apiKey = import.meta.env.VITE_API_KEY
const baseUrl = import.meta.env.VITE_BASE_URL


//Trending Movies

export const fetchTrendingMovies = async () => {
    try {
        const res = await Axios.get(
            `${baseUrl}/trending/movie/week?api_key=${apiKey}&language=en-US`,
        );

        return res.data.results;
    } catch (error) {
        console.log(error, "Error in Fetching Trending Movies");
    }
}

// Popular Movies
export const fetchPopularMovies = async (page = 1) => {
    try {
        const res = await Axios.get(
            `${baseUrl}/movie/popular?api_key=${apiKey}&language=en-US&page=${page}`,
        );

        return res.data.results;
    } catch (error) {
        console.log(error, "Error in Fetching Popular Movies");

    }
};

// Single Movie Details
export const getMovieDetails = async (id) =>{
    try {
        
        let res = await Axios.get(`${baseUrl}/movie/${id}?api_key=${apiKey}&language-en-US`,
        );
        return res.data;
    } catch (error) {
        console.log(error, "Error in Fetching Movie Details");
    }
}