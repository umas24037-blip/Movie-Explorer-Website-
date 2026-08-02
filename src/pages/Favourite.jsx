import { getFav } from "../components/fav";
import MovieCard from "../components/MovieCard";

const Favourite = () => {
  const favs = getFav();

  if (favs.length === 0) {
    return (
      <h2 className="text-center text-xl font-semibold mt-10 animate-bounce">
        No Favourite Movies
      </h2>
    );
  }
  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-center text-3xl font-bold text-blue-400 text-shadow-lg text-shadow-blue-600 mb-10">Favourite</h1>

      <div className="grid grid-cols-4 gap-6 mx-auto px-4">
        {favs.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
};
export default Favourite;
