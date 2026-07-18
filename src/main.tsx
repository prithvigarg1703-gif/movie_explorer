import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./context/ThemeContext";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import "./index.css";

import { FavoritesProvider } from "./context/FavoritesContext.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>

<BrowserRouter>

    <ThemeProvider>

        <FavoritesProvider>

            <App />

        </FavoritesProvider>

    </ThemeProvider>

</BrowserRouter>

    </StrictMode>
);