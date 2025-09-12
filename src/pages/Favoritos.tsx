import { useEffect, useState } from "react";
import { useFavorites } from "../hooks/useFavorites";
import { buscarProdutos } from "../services/Services.ts";
import type { Produto } from "../models/Produto.ts";
import imagemGenerica from "../assets/img/produto_generico.png";

const Favoritos = () => {
    const { favorites, toggleFavorite, isFavorite } = useFavorites();
    const [produtos, setProdutos] = useState<Produto[]>([]);

    async function carregarProdutos() {
        try {
            const lista = await buscarProdutos();
            setProdutos(
                lista.map((p) => ({
                    ...p,
                    id: Number(p.id),
                    preco: Number(p.preco),
                }))
            );
        } catch (erro) {
            console.error("Erro ao carregar produtos:", erro);
        }
    }

    useEffect(() => {
        carregarProdutos();
    }, []);

    const produtosFavoritos = produtos.filter((p) => favorites.includes(p.id));

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <h2
                className="dm-sans text-center text-2xl pt-5 text-gray-700 font-extralight mb-4"
                style={{ color: "#fa7143ff" }}
            >
                Meus Favoritos
            </h2>

            {produtosFavoritos.length === 0 ? (
                <p className="text-center text-gray-500 mt-8">
                    Você ainda não favoritou nenhum produto 😢
                </p>
            ) : (
                <div
                    className="grid gap-6"
                    style={{
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 280px))",
                        justifyContent: "center",
                    }}
                >
                    {produtosFavoritos.map((produto) => (
                        <div
                            key={produto.id}
                            className="bg-white rounded-2xl shadow-md overflow-hidden font-sans hover:scale-105 transition-transform"
                            style={{ maxWidth: "280px" }}
                        >
                            <div className="w-full h-44 overflow-hidden">
                                <img
                                    src={produto.imagem || imagemGenerica}
                                    alt={produto.nome}
                                    className="w-full h-full"
                                />
                            </div>

                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h2 className="text-lg font-bold text-gray-800">
                                            {produto.nome}
                                        </h2>
                                        <p className="text-sm text-gray-600">{produto.descricao}</p>
                                    </div>
                                    <button
                                        onClick={() => toggleFavorite(produto.id)}
                                        className="focus:outline-none"
                                        aria-label={`Remover ${produto.nome} dos favoritos`}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill={isFavorite(produto.id) ? "#ef4444" : "none"}
                                            stroke={isFavorite(produto.id) ? "none" : "#ef4444"}
                                            strokeWidth="2"
                                            className="w-6 h-6 transition-colors duration-200"
                                        >
                                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                                              2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81
                                              14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4
                                              6.86-8.55 11.54L12 21.35z" />
                                        </svg>
                                    </button>
                                </div>

                                <p className="text-lg font-semibold text-gray-800 mb-4">
                                    {typeof produto.preco === "number"
                                        ? produto.preco.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })
                                        : "R$ 0,00"}
                                </p>
                                <div className="flex space-x-3">
                                    <button className="flex-1 px-3 py-2 rounded-xl bg-[#FFDB64] text-amber-900 font-semibold text-sm hover:bg-amber-500 transition shadow">
                                        Repetir o pedido
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favoritos;
