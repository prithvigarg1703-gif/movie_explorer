import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { FaGlobe, FaGoogle } from "react-icons/fa";
import Loader from "../components/Loader";
import api from "../services/api";
import { useFavorites } from "../context/FavoritesContext";
import { useTheme } from "../context/ThemeContext";

import type { Show } from "../types/movie";

function MovieDetails() {
    const { darkMode } = useTheme();
    const { id } = useParams();

    const [movie, setMovie] = useState<Show | null>(null);

    const [loading, setLoading] = useState(true);

    const {
        addFavorite,
        removeFavorite,
        isFavorite,
    } = useFavorites();

    useEffect(() => {

        async function getMovie() {

            try {

                const response = await api.get<Show>(
                    `/shows/${id}`
                );

                setMovie(response.data);

            }

            catch (error) {

                console.log(error);

            }

            finally {

                setLoading(false);

            }

        }

        getMovie();

    }, [id]);

    if (loading) {

    return (

        <div className={`

min-h-screen

${darkMode ? "bg-slate-900" : "bg-gray-100"}

`}>

            <div className="max-w-7xl mx-auto px-6 py-10">

                <Loader />

            </div>

        </div>

    );

}

    if (!movie) {

        return (

            <div className="min-h-screen bg-slate-900 flex justify-center items-center">

                <h1 className="text-white text-3xl">

                    Movie Not Found

                </h1>

            </div>

        );

    }

    const favorite = isFavorite(movie.id);

    return (

        <div className="min-h-screen bg-slate-900 text-white">

            <div className="max-w-7xl mx-auto px-6 py-10">

                <Link
                    to="/"
                    className="text-cyan-400 hover:text-cyan-300"
                >
                    ← Back
                </Link>

                <div className="grid lg:grid-cols-2 gap-10 mt-8">

                    <img
                        src={
                            movie.image?.original ??
                            "https://via.placeholder.com/500x700?text=No+Image"
                        }
                        alt={movie.name}
                        className="rounded-2xl shadow-2xl"
                    />

                    <div>

                        <div className="flex justify-between items-center">

                            <h1 className="text-5xl font-bold">

                                {movie.name}

                            </h1>

                            <button
                                onClick={() =>
                                    favorite
                                        ? removeFavorite(movie.id)
                                        : addFavorite(movie)
                                }
                                className="text-3xl"
                            >

                                {

                                    favorite ?

                                        <FaHeart className="text-red-500" />

                                        :

                                        <FaRegHeart />

                                }

                            </button>

                        </div>

                        <div className="flex gap-3 mt-6 flex-wrap">

                            {

                                movie.genres.map((genre) => (

                                    <span
                                        key={genre}
                                        className="bg-cyan-600 px-4 py-2 rounded-full"
                                    >

                                        {genre}

                                    </span>

                                ))

                            }

                        </div>

                        <p className="mt-6 text-xl">

                            ⭐ {movie.rating.average ?? "N/A"}

                        </p>

                        <p className="mt-3">

                            <strong>Language:</strong> {movie.language}

                        </p>

                        <p className="mt-2">

                            <strong>Status:</strong> {movie.status}

                        </p>

                        <p className="mt-2">

                            <strong>Premiered:</strong> {movie.premiered}

                        </p>

                        <p className="mt-2">

                            <strong>Runtime:</strong> {movie.runtime} min

                        </p>

                        <div
                            className="mt-8 leading-8 text-gray-300"
                            dangerouslySetInnerHTML={{
                                __html: movie.summary,
                            }}
                        />

<div className="flex flex-wrap gap-4 mt-10">

    {

        movie.officialSite && (

            <a
                href={movie.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="
                bg-red-500
                hover:bg-red-600
                px-6
                py-3
                rounded-xl
                transition
                font-semibold
                "
            >

                        <>
            <FaGlobe className="inline mr-2" />
            Official Website
        </>

            </a>

        )

    }

    <a
        href={`https://www.google.com/search?q=${encodeURIComponent(
            movie.name + " TV Show"
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="
        bg-cyan-500
        hover:bg-cyan-600
        px-6
        py-3
        rounded-xl
        transition
        font-semibold
        "
    >

        <>
    <FaGoogle className="inline mr-2" />
    Search on Google
</>

    </a>

</div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default MovieDetails;