import { createContext, useContext, useEffect, useState } from "react";

interface ThemeContextType {

    darkMode: boolean;

    toggleTheme: () => void;

}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({

    children,

}: {

    children: React.ReactNode;

}) {

    const [darkMode, setDarkMode] = useState(() => {

        const saved = localStorage.getItem("theme");

        return saved ? JSON.parse(saved) : true;

    });

    useEffect(() => {

        localStorage.setItem(

            "theme",

            JSON.stringify(darkMode)

        );

    }, [darkMode]);

    function toggleTheme() {

        setDarkMode(!darkMode);

    }

    return (

        <ThemeContext.Provider
            value={{
                darkMode,
                toggleTheme,
            }}
        >

            {children}

        </ThemeContext.Provider>

    );

}

export function useTheme() {

    return useContext(ThemeContext)!;

}