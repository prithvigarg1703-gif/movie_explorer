import { FaSearch } from "react-icons/fa";

interface SearchBarProps {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
}

function SearchBar({
    search,
    setSearch,
}: SearchBarProps) {

    return (

        <div className="relative max-w-3xl mx-auto group">

            <FaSearch
                className="
                absolute
                left-6
                top-1/2
                -translate-y-1/2
                text-gray-400
                text-lg
                group-focus-within:text-red-500
                transition-colors
                duration-300
                "
            />

            <input
                type="text"

                value={search}

                onChange={(e) => setSearch(e.target.value)}

                placeholder="Search for TV Shows..."

                className="
                w-full
                rounded-full

                bg-white/10
                backdrop-blur-md

                border
                border-white/20

                py-5
                pl-16
                pr-6

                text-white
                text-lg

                placeholder:text-gray-400

                outline-none

                shadow-lg

                transition-all
                duration-300

                focus:border-red-500
                focus:ring-4
                focus:ring-red-500/20
                focus:bg-white/15
                "
            />

            {search && (

                <button

                    onClick={() => setSearch("")}

                    className="
                    absolute
                    right-5
                    top-1/2
                    -translate-y-1/2

                    text-gray-400
                    hover:text-red-500

                    text-xl

                    transition
                    "
                >
                    ✕

                </button>

            )}

        </div>

    );

}

export default SearchBar;