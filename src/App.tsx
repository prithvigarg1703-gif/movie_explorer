import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";

function App() {

    return (

<Routes>

    <Route
        path="/"
        element={<Home />}
    />

    <Route
        path="/movie/:id"
        element={<MovieDetails />}
    />

    <Route
        path="/favorites"
        element={<Favorites />}
    />

    <Route
        path="*"
        element={<NotFound />}
    />

</Routes>

    );

}

export default App;