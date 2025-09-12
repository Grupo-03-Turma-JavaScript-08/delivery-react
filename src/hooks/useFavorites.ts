import { useState, useEffect } from "react";
import { useCarrinho } from "./useCarrinho";

export function useFavorites() {
    const { adicionarAoCarrinho } = useCarrinho();

    const [favorites, setFavorites] = useState<number[]>(() => {
        const stored = localStorage.getItem("favorites");
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    function toggleFavorite(id: number) {
        setFavorites((prev) =>
            prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
        );
    }

    function isFavorite(id: number) {
        return favorites.includes(id);
    }

    return { favorites, toggleFavorite, isFavorite, adicionarAoCarrinho };
}
