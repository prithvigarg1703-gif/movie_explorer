interface FilterBarProps {

    selectedGenre: string;

    setSelectedGenre: React.Dispatch<React.SetStateAction<string>>;

}

const genres = [

    "All",

    "Action",

    "Adventure",

    "Comedy",

    "Crime",

    "Drama",

    "Fantasy",

    "Horror",

    "Romance",

    "Sci-Fi",

    "Thriller",

];

function FilterBar({

    selectedGenre,

    setSelectedGenre,

}: FilterBarProps) {

    return (

        <div className="flex flex-wrap justify-center gap-3 mt-8">

            {

                genres.map((genre) => (

                    <button

                        key={genre}

                        onClick={() => setSelectedGenre(genre)}

                        className={`
                            px-5
                            py-2
                            rounded-full
                            transition
                            font-medium
                            ${
                                selectedGenre === genre
                                    ? "bg-cyan-500 text-white"
                                    : "bg-slate-800 text-gray-300 hover:bg-slate-700"
                            }
                        `}
                    >

                        {genre}

                    </button>

                ))

            }

        </div>

    );

}

export default FilterBar;