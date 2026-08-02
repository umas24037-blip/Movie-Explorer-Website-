import { fetchTrendingMovies } from "../services/apiService";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrendingMovies()
      .then((data) => {
        console.log(data.slice(0, 4));
        setMovies(data.slice(0, 4));
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-black via-gray-950 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-linear-to-r from-gray-900 via-black to-gray-900 p-8 rounded-3xl shadow-2xl border border-gray-800">
          <h1 className="text-5xl font-bold">🎬Welcome to Movie Explorer</h1>
          <p className="text-gray-300 text-lg mt-5">
            Discover Trending and Popular Movies
          </p>
          <Link
            to="/movies"
            className="inline-block mt-6 bg-yellow-400 text-black font-bold px-8 py-3 rounded-xl hover:bg-yellow-500 text-lg"
          >
            {" "}
            🍿Explorer Movies
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pb-14">
        <h2 className="text-3xl font-bold text-center text-yellow-400 mb-10 animate-pulse text-shadow-md text-shadow-amber-500">
          Trending Movies
        </h2>
        <div className="grid grid-cols-4 gap-8">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-lg p-5 hover:shadow-yellow-500/30"
            >
              <img
                src={`http://image.tmdb.org/t/p/w300/${movie.poster_path}`}
                alt="loading...."
                className="w-full h-80 hover:scale-105 transition duration-500"
              />
              <div className="p-3">
                <h3 className="text-lg font-bold text-center">{movie.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default Home;