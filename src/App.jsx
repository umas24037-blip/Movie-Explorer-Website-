import {BrowserRouter,Routes,Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";  
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MoviesDetails from "./pages/MoviesDetails";
import Favourite from "./pages/Favourite";
import Error from "./pages/Error";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/movies" element={<Movies/>}/>
        <Route path="/fav" element={<Favourite/>}/>
        <Route path="/movie-details/:id" element={<MoviesDetails/>}/>
        <Route path="*" element={<Error/>}/>
      </Routes>
      <ToastContainer/>
    </BrowserRouter>
  )
}
export default App;