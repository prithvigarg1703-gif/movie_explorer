import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div className="min-h-screen bg-slate-900 flex justify-center items-center">

            <div className="text-center">

                <h1 className="text-8xl font-bold text-cyan-400">

                    404

                </h1>

                <h2 className="text-3xl text-white mt-6">

                    Page Not Found

                </h2>

                <p className="text-gray-400 mt-4">

                    The page you are looking for doesn't exist.

                </p>

                <Link

                    to="/"

                    className="
                    inline-block
                    mt-8
                    bg-cyan-500
                    hover:bg-cyan-600
                    text-white
                    px-6
                    py-3
                    rounded-xl
                    transition
                    "

                >

                    Back to Home

                </Link>

            </div>

        </div>

    );

}

export default NotFound;