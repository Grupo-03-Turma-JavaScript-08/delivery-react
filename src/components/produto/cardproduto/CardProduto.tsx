import { useState } from "react";
import { useFavorites } from "../../../hooks/useFavorites.ts";
import type { Produto } from "../../../models/Produto.ts";
import imagemGenerica from "../../../assets/img/produto_generico.png";
import ModalAtualizarProduto from "../../modal/modalproduto/ModalAtualizarProduto.tsx";
import ModalDeletarProduto from "../../modal/modalproduto/ModalDeletarProduto.tsx";

type Props = {
    produtos: Produto[];
    recarregar: () => Promise<void>;
};

const CardProduto = ({ produtos, recarregar }: Props) => {
    const { toggleFavorite, isFavorite } = useFavorites();
    const [abrirEditar, setAbrirEditar] = useState(false);
    const [abrirDeletar, setAbrirDeletar] = useState(false);
    const [produtoSelecionado, setProdutoSelecionado] = useState<number | null>(null);

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <h2
                className="dm-sans text-center text-2xl pt-5 text-gray-700 font-extralight mb-4"
                style={{ color: "#fa7143ff" }}
            >
                Produtos
            </h2>

            <div
                className="grid gap-6"
                style={{
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 280px))",
                    justifyContent: "center",
                }}
            >
                {produtos.map((produto) => (
                    <div
                        key={produto.id}
                        className="flex flex-col items-center bg-white p-4 w-50 rounded-xl shadow-sm cursor-pointer hover:scale-105 transition-transform"

                    >
                        <div className="w-full h-44 overflow-hidden">
                            <img
                                src={produto.fotoUrl || imagemGenerica}
                                alt={produto.nome}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h2 className="text-lg font-bold text-gray-800">{produto.nome}</h2>
                                <button
                                    onClick={() => toggleFavorite(produto.id)}
                                    className="focus:outline-none"
                                    aria-label={`Favoritar ${produto.nome}`}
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
                                          2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09
                                          3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4
                                          6.86-8.55 11.54L12 21.35z" />
                                    </svg>
                                </button>
                            </div>

                            <p className="text-lg font-semibold text-gray-800 mb-4">
                                {typeof produto.categoria === "string"
                                    ? produto.categoria
                                    : produto.categoria?.descricao}
                            </p>

                            <p className="text-lg font-semibold text-gray-800 mb-4">
                                {typeof produto.preco === "number"
                                    ? produto.preco.toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                    })
                                    : "R$ 0,00"}
                            </p>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => {
                                        setProdutoSelecionado(produto.id);
                                        setAbrirEditar(true);
                                    }}
                                    className="flex-1 px-3 py-2 rounded-xl bg-[#FFDB64] text-amber-900 font-semibold text-sm hover:bg-amber-500 transition shadow"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => {
                                        setProdutoSelecionado(produto.id);
                                        setAbrirDeletar(true);
                                    }}
                                    className="flex-1 px-3 py-2 rounded-xl bg-amber-800 text-white font-semibold text-sm hover:bg-amber-900 transition shadow"
                                >
                                    Deletar
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <ModalAtualizarProduto
                isOpen={abrirEditar}
                onClose={() => {
                    setAbrirEditar(false);
                    recarregar();
                }}
                produtoId={produtoSelecionado}
            />

            <ModalDeletarProduto
                isOpen={abrirDeletar}
                onClose={() => {
                    setAbrirDeletar(false);
                    recarregar();
                }}
                produtoId={produtoSelecionado}
            />
        </div>
    );
};

export default CardProduto;
