function Loader() {

    return (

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

                Array.from({ length: 8 }).map((_, index) => (

                    <div
                        key={index}
                        className="
                        animate-pulse
                        bg-slate-800
                        rounded-2xl
                        overflow-hidden
                        "
                    >

                        <div
                            className="
                            h-[420px]
                            bg-slate-700
                            "
                        />

                        <div className="p-5">

                            <div
                                className="
                                h-6
                                bg-slate-700
                                rounded
                                "
                            />

                            <div
                                className="
                                h-4
                                bg-slate-700
                                rounded
                                mt-4
                                w-1/2
                                "
                            />

                            <div className="flex gap-2 mt-5">

                                <div
                                    className="
                                    h-6
                                    w-16
                                    rounded-full
                                    bg-slate-700
                                    "
                                />

                                <div
                                    className="
                                    h-6
                                    w-20
                                    rounded-full
                                    bg-slate-700
                                    "
                                />

                            </div>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default Loader;