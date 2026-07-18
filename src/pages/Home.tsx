import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import useDebounce from "../hooks/useDebounce";
import Loader from "../components/Loader";
import api from "../services/api";
import { useTheme } from "../context/ThemeContext";

import type { SearchResult } from "../types/movie";

function Home() {
  const { darkMode } = useTheme();
    const [shows, setShows] = useState<SearchResult[]>([]);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);
    const [loading, setLoading] = useState(false);
    const [selectedGenre, setSelectedGenre] = useState("All");

    useEffect(() => {

async function searchShows() {

    try {

        setLoading(true);

        if (debouncedSearch.trim() === "") {

            const response = await api.get("/shows?page=1");

            setShows(

                response.data.map((show: any) => ({

                    score: 1,

                    show,

                }))

            );

        }

        else {

            const response = await api.get<SearchResult[]>(

                `/search/shows?q=${debouncedSearch}`

            );

            setShows(response.data);

        }

    }

    catch (error) {

        console.log(error);

    }

    finally {

        setLoading(false);

    }

}

        searchShows();

    }, [debouncedSearch]);


return (
    <div
        className={`
        min-h-screen
        ${
            darkMode
                ? "bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white"
                : "bg-gradient-to-br from-gray-100 via-white to-gray-200 text-black"
        }
    `}
    >
        <Navbar />

        {/* Hero Section */}

        <section className="max-w-7xl mx-auto px-6 pt-16 pb-6 text-center">

            <h1
                className={`
                text-5xl
                md:text-6xl
                font-extrabold
                mb-6
                ${darkMode ? "text-white" : "text-gray-900"}
            `}
            >
                🎬 Movie Explorer
            </h1>

            <p
                className={`
                text-lg
                md:text-xl
                max-w-3xl
                mx-auto
                mb-6
                ${
                    darkMode
                        ? "text-gray-400"
                        : "text-gray-600"
                }
            `}
            >
                Discover thousands of TV shows, explore ratings,
                genres and keep your favourite shows in one place.
            </p>

            <div className="max-w-3xl mx-auto">

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />

            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-6 max-w-5xl mx-auto">

    {[
        "All",
        "Action",
        "Adventure",
        "Comedy",
        "Crime",
        "Drama",
        "Fantasy",
        "Horror",
        "Romance",
        "Thriller",
    ].map((genre) => (

        <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`
                px-5
                py-2.5
                rounded-full
                font-medium
                transition-all
                duration-300
                hover:scale-105

                ${
                    selectedGenre === genre
                        ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                        : darkMode
                        ? "bg-slate-800 hover:bg-slate-700 text-white"
                        : "bg-white hover:bg-red-500 hover:text-white shadow"
                }
            `}
        >
            {genre}
        </button>

    ))}

</div>
        </section>

        

        {/* Heading */}

        <div className="max-w-7xl mx-auto px-6 mt-8">

            <h2
                className={`
                text-3xl
                font-bold
                mb-8
                ${darkMode ? "text-white" : "text-gray-900"}
            `}
            >
                {debouncedSearch === ""
                    ? "🔥 Featured TV Shows"
                    : `🔍 Results for "${debouncedSearch}"`}
            </h2>

        </div>

        {/* Movies */}

        <div className="max-w-7xl mx-auto px-6 pb-16">

            {loading ? (

                <Loader />

            ) : shows.length === 0 ? (

                <div className="text-center py-24">

                    <div className="text-7xl mb-5">🎬</div>

                    <h2 className="text-3xl font-bold mb-3">

                        No Shows Found

                    </h2>

                    <p className="text-gray-500">

                        Try searching for another TV show.

                    </p>

                </div>

            ) : (

                <div
                    className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    lg:grid-cols-3
                    xl:grid-cols-4
                    gap-8
                "
                >
                    {shows
                        .filter((item) => {

                            if (selectedGenre === "All")
                                return true;

                            return item.show.genres.includes(selectedGenre);

                        })
                        .map((item) => (

                            <MovieCard
                                key={item.show.id}
                                movie={item.show}
                            />

                        ))}
                </div>

            )}

        </div>

    </div>
);

}

export default Home;