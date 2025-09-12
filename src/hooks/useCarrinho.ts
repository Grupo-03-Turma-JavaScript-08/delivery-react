import { useState, useEffect } from "react";

type ItemCarrinho = {
    id: number;
    nome: string;
    preco: string;
    quantidade: number;
};

export function useCarrinho() {
    const [carrinho, setCarrinho] = useState<ItemCarrinho[]>(() => {
        const stored = localStorage.getItem("carrinho");
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
    }, [carrinho]);

    function adicionarAoCarrinho(item: ItemCarrinho) {
        setCarrinho((prev) => {
            const existente = prev.find((p) => p.id === item.id);
            if (existente) {
                return prev.map((p) =>
                    p.id === item.id ? { ...p, quantidade: p.quantidade + 1 } : p
                );
            }
            return [...prev, { ...item, quantidade: 1 }];
        });
    }

    function removerDoCarrinho(id: number) {
        setCarrinho((prev) => prev.filter((item) => item.id !== id));
    }

    function limparCarrinho() {
        setCarrinho([]);
    }

    return { carrinho, adicionarAoCarrinho, removerDoCarrinho, limparCarrinho };
}
