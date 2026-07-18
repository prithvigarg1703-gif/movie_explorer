import { Link } from "react-router-dom";

import MovieCard from "../components/MovieCard";

import { useFavorites } from "../context/FavoritesContext";
import { useTheme } from "../context/ThemeContext";
function Favorites() {

    const { favorites } = useFavorites();
    const { darkMode } = useTheme();
    return (

        <div className={`

min-h-screen

${darkMode ? "bg-slate-900" : "bg-gray-100"}

`}>

            <div className="max-w-7xl mx-auto px-6 py-10">

                <div className="flex justify-between items-center">

                    <h1 className="text-4xl font-bold text-white">

                        ❤️ My Favorites

                    </h1>

                    <Link
                        to="/"
                        className="
                        bg-cyan-500
                        hover:bg-cyan-600
                        text-white
                        px-5
                        py-2
                        rounded-lg
                        transition
                        "
                    >

                        Back Home

                    </Link>

                </div>

                {

                    favorites.length === 0 ?

                    (

                        <div className="flex justify-center items-center h-[70vh]">

                            <h2 className="text-3xl text-gray-400">

                                No Favorite Shows Yet ❤️

                            </h2>

                        </div>

                    )

                    :

                    (

                        <div
                            className="
                            grid
                            sm:grid-cols-2
                            md:grid-cols-3
                            lg:grid-cols-4
                            gap-8
                            mt-10
                            "
                        >

                            {

                                favorites.map((movie) => (

                                    <MovieCard
                                        key={movie.id}
                                        movie={movie}
                                    />

                                ))

                            }

                        </div>

                    )

                }

            </div>

        </div>

    );

}

export default Favorites;