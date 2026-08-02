import { getMovieDetails } from "../services/apiService";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { addToFav, removeFromFav, isFav } from "../components/fav";
import { toast } from "react-toastify";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [fav, setFav] = useState();

  useEffect(() => {
    getMovieDetails(id)
      .then((data) => {
        console.log(data);
        setMovie(data);
        setFav(isFav(data.id));
      })
      .catch((err) => console.log(err));
  }, []);

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold animate-pulse">
          Loading Movie Details.....
        </h2>
      </div>
    );
  }

    const toggleFav = () => {
      if (fav) {
        removeFromFav(movie.id);
        toast.info(`${movie.title} removed from favourites`);
      } else {
        addToFav(movie);
        toast.success(`${movie.title} added to favourites`);
      }
      setFav(!fav);
    };

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden md:flex">
        <img
          src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
          alt="loading"
          className="md:w-1/3"
        />

        <div className="md:w-2/3 p-6">
        <h1 className="text-3xl font-bold mb-4 " >{movie.title}</h1>
          <p className="text-gray-700 text-justify mb-4">{movie.overview}</p>
          <p className="font-semibold mb-2 ">⭐Rating: {movie.vote_average}</p>
          <p className="mb-4 text-gray-700">
            📆Release Date: {movie.realease_date}
          </p>
          <button className="bg-red-600 text-white hover:bg-red px-5 py-3 rounded-lg "
          onClick={toggleFav}>
            {fav ? "Remove from Favourites ♥️" : "Add To Favourites 🤍"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;