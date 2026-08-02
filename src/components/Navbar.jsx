import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-linear-to-r from-gray-800 via-black to-gray-900 shadow-xl sticky top-0 z-50 ">
      <div className="max-w-8xl mx-auto px-6 ">
        <div className="flex justify-between items-center h-16">
          <Link
            to="#"
            className="text-yellow-400 font-extrabold text-3xl tracking-wide hover:scale-105 transition duration-400 "
          >
            🎬Movie Explorer
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/" className="text-white px-4 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-400">Home</Link>
            <Link to="/movies" className="text-white px-4 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-400">Movies</Link>
            <Link to="/fav" className="text-white px-4 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-400" >Favourite</Link>
          </div>
        </div>
      </div>
    </nav>  
  );
};
export default Navbar;