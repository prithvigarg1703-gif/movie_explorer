import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";

import { useFavorites } from "../context/FavoritesContext";

import type { Show } from "../types/movie";

interface MovieCardProps {
    movie: Show;
}

function MovieCard({ movie }: MovieCardProps) {

    const {
        addFavorite,
        removeFavorite,
        isFavorite,
    } = useFavorites();

    const favorite = isFavorite(movie.id);

    function handleFavorite(
        e: React.MouseEvent<HTMLButtonElement>
    ) {

        e.preventDefault();

        if (favorite) {

            removeFavorite(movie.id);

        }

        else {

            addFavorite(movie);

        }

    }

    return (

        <Link to={`/movie/${movie.id}`}>

            <div
                className="
                group
                relative
                overflow-hidden
                rounded-3xl
                bg-slate-900
                shadow-xl
                transition-all
                duration-500
                hover:-translate-y-3
                hover:shadow-red-500/30
                "
            >

                {/* Poster */}

                <div className="relative overflow-hidden">

                    <img
                        src={
                            movie.image?.original ??
                            "https://via.placeholder.com/500x700?text=No+Image"
                        }
                        alt={movie.name}
                        loading="lazy"
                        className="
                        w-full
                        h-[430px]
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                        "
                    />

                    {/* Gradient */}

                    <div
                        className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black
                        via-black/20
                        to-transparent
                        "
                    />

                    {/* Rating Badge */}

                    <div
                        className="
                        absolute
                        top-4
                        left-4

                        flex
                        items-center
                        gap-2

                        bg-yellow-400
                        text-black

                        px-3
                        py-2

                        rounded-full

                        font-bold
                        text-sm

                        shadow-lg
                        "
                    >

                        <FaStar className="text-amber-700" />

                        <span>

                            {movie.rating.average ?? "N/A"}

                        </span>

                    </div>

                    {/* Favorite Button */}

                    <button
                        onClick={handleFavorite}
                        className="
                        absolute
                        top-4
                        right-4

                        z-10

                        bg-black/70
                        backdrop-blur-md

                        p-3

                        rounded-full

                        hover:scale-110
                        active:scale-95
                        transition
                        "
                    >

                        {

                            favorite

                                ?

                                <FaHeart
                                    size={18}
                                    className="text-red-500"
                                />

                                :

                                <FaRegHeart
                                    size={18}
                                    className="text-white"
                                />

                        }

                    </button>

                    {/* Movie Title */}

                    <div
                        className="
                        absolute
                        bottom-5
                        left-5
                        right-5
                        "
                    >

                        <h2
                            className="
                            text-white
                            text-2xl
                            font-bold
                            drop-shadow-lg
                            "
                        >

                            {movie.name}

                        </h2>

                    </div>

                </div>

                {/* Details */}

                <div className="p-5">

                    <div
                        className="
                        flex
                        justify-between
                        items-center
                        "
                    >

                        <span className="text-gray-400">

                            📅 {

                                movie.premiered

                                    ?

                                    movie.premiered.split("-")[0]

                                    :

                                    "N/A"

                            }

                        </span>

                        <span
                            className="
                            bg-cyan-500/20
                            text-cyan-300
                            px-3
                            py-1
                            rounded-full
                            text-sm
                            "
                        >

                            {movie.language}

                        </span>

                    </div>

                    <div className="flex flex-wrap gap-2 mt-5">

                        {

                            movie.genres
                                .slice(0, 3)
                                .map((genre) => (

                                    <span
                                        key={genre}
                                        className="
                                        px-3
                                        py-1

                                        rounded-full

                                        text-xs
                                        font-semibold

                                        bg-red-500/15
                                        text-red-300

                                        border
                                        border-red-500/20

                                        hover:bg-red-500
                                        hover:text-white

                                        transition
                                        "
                                    >

                                        {genre}

                                    </span>

                                ))

                        }

                    </div>

                </div>

            </div>

        </Link>

    );

}

export default MovieCard;