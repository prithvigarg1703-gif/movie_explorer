import { NavLink } from "react-router-dom";
import { FaMoon, FaSun, FaHeart } from "react-icons/fa";

import { useTheme } from "../context/ThemeContext";
import { useFavorites } from "../context/FavoritesContext";

function Navbar() {

    const {
        darkMode,
        toggleTheme,
    } = useTheme();

    const {
        favorites,
    } = useFavorites();

    return (

        <nav
            className={`
            sticky
            top-0
            z-50

            backdrop-blur-xl

            border-b

            transition-all
            duration-300

            ${
                darkMode
                    ? "bg-black/70 border-white/10"
                    : "bg-white/90 border-gray-200 shadow-md"
            }
            `}
        >

            <div
                className="
                max-w-[1400px]
                mx-auto

                px-5
                md:px-8

                h-20

                flex
                items-center
                justify-between
                "
            >

                {/* Logo */}

                <NavLink
                    to="/"
                    className="
                    flex
                    items-center
                    gap-3

                    hover:scale-105

                    transition-all
                    duration-300
                    "
                >

                    <span className="text-4xl">

                        🎬

                    </span>

                    <div className="flex flex-col leading-none">

                        <span
                            className="
                            text-2xl
                            md:text-3xl

                            font-black

                            tracking-wide

                            bg-gradient-to-r
                            from-red-500
                            via-orange-500
                            to-yellow-500

                            bg-clip-text
                            text-transparent
                            "
                        >

                            Movie Explorer

                        </span>

                        <span
                            className={`
                            text-xs

                            ${
                                darkMode
                                    ? "text-gray-400"
                                    : "text-gray-500"
                            }
                            `}
                        >

                            Discover TV Shows

                        </span>

                    </div>

                </NavLink>

                {/* Right Side */}

                <div className="flex items-center gap-4">

                    <NavLink
                        to="/favorites"
                        className={({ isActive }) => `
                        flex
                        items-center
                        gap-2

                        px-4
                        md:px-5

                        py-2.5

                        rounded-full

                        transition-all
                        duration-300

                        hover:scale-105

                        ${
                            isActive
                                ? "bg-red-500 text-white"
                                : darkMode
                                ? "bg-slate-800 text-white hover:bg-slate-700"
                                : "bg-gray-100 text-gray-800 hover:bg-red-500 hover:text-white shadow-md"
                        }
                        `}
                    >

                        <FaHeart />

                        <span className="hidden sm:block">

                            Favorites

                        </span>

                        <span
                            className="
                            min-w-[24px]
                            h-6

                            px-2

                            flex
                            items-center
                            justify-center

                            rounded-full

                            bg-red-500
                            text-white

                            text-xs
                            font-bold
                            "
                        >

                            {favorites.length}

                        </span>

                    </NavLink>

                    <button
                        onClick={toggleTheme}
                        className={`
                        w-12
                        h-12

                        rounded-full

                        flex
                        items-center
                        justify-center

                        transition-all
                        duration-300

                        hover:scale-110
                        active:scale-95

                        ${
                            darkMode
                                ? "bg-slate-800 hover:bg-slate-700"
                                : "bg-gray-200 hover:bg-gray-300"
                        }
                        `}
                    >

                        {

                            darkMode

                                ?

                                <FaSun
                                    className="
                                    text-yellow-500
                                    text-xl
                                    "
                                />

                                :

                                <FaMoon
                                    className="
                                    text-slate-700
                                    text-xl
                                    "
                                />

                        }

                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;