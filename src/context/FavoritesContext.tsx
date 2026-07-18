import { createContext, useContext, useEffect, useState } from "react";

import type { Show } from "../types/movie";

interface FavoritesContextType {
  favorites: Show[];
  addFavorite: (movie: Show) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [favorites, setFavorites] = useState<Show[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("favorites");

    if (data) {
      setFavorites(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function addFavorite(movie: Show) {
    if (!favorites.find((item) => item.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  }

  function removeFavorite(id: number) {
    setFavorites(
      favorites.filter((movie) => movie.id !== id)
    );
  }

  function isFavorite(id: number) {
    return favorites.some((movie) => movie.id === id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext)!;
}