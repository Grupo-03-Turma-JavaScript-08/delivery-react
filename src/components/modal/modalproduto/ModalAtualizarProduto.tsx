import React, { useState, useEffect } from "react";
import { atualizarProduto, buscarProdutoPorId } from "../../../services/Services.ts";
import SyncLoader from "react-spinners/SyncLoader";
import {ToastAlerta} from "../../../utils/ToastAlert.ts";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    produtoId: number | null;
};

const ModalAtualizarProduto: React.FC<ModalProps> = ({ isOpen, onClose, produtoId }) => {
    const [produto, setProduto] = useState({
        id: 0,
        nome: "",
        categoria: "",
        preco: 0,
        validade: "",
        saudavel: false,
        disponibilidade: true,
        imagem: "",
    });

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (produtoId && isOpen) {
            buscarProdutoPorId(produtoId).then((data) =>
                setProduto({
                    ...data,
                    preco: Number(data.preco)
                }));
        }
    }, [produtoId, isOpen]);

    if (!isOpen) return null;

    function atualizarEstado(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        // @ts-ignore
        const { name, value, type, checked } = e.target;
        setProduto({
            ...produto,
            [name]: type === "checkbox" ? checked : name === "preco" ? Number(value.replace(",",".")) : value,
        });
    }

    async function salvarAlteracoes(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        try {
            await atualizarProduto(produto);
            ToastAlerta("Produto atualizado com sucesso!", "sucesso");
            onClose();
        } catch (erro) {
            ToastAlerta("Erro ao atualizar produto.", "erro");
            console.error("Erro:", erro);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-white/30 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-3xl shadow-2xl p-4 md:p-6 max-w-lg w-full max-h-[90vh] relative border-4 [border-color:#fa7143]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
                    onClick={onClose}
                    aria-label="Fechar modal"
                >
                    &times;
                </button>

                <h1 className="text-3xl font-bold text-[#fa7143] mb-6 text-center">Editar Produto</h1>
                <div className="max-h-[75vh] overflow-y-auto pr-2">
                    <form className="space-y-4" onSubmit={salvarAlteracoes}>

                    <label className="block text-base font-medium text-gray-800 mb-2">
                        Categoria: {produto.categoria.descricao}
                    </label>

                    <label className="block text-base font-medium text-gray-800 mb-2">
                        Nome:
                    </label>
                    <input
                        type="text"
                        name="nome"
                        value={produto.nome}
                        onChange={atualizarEstado}
                        placeholder="Nome"
                        className="w-full p-3 rounded-2xl border border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        required
                    />

                    <label className="block text-base font-medium text-gray-800 mb-2">
                        Preço:
                    </label>
                    <input
                        type="number"
                        name="preco"
                        value={produto.preco}
                        onChange={atualizarEstado}
                        placeholder="Preço"
                        className="w-full p-3 rounded-2xl border border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        required
                    />

                    <label className="block text-base font-medium text-gray-800 mb-2">
                        Validade:
                    </label>
                    <input
                        type="date"
                        name="validade"
                        value={produto.validade}
                        onChange={atualizarEstado}
                        className="w-full p-3 rounded-2xl border border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
                    />
                    <label className="block text-base font-medium text-gray-800 mb-2">
                        Foto (URL):
                    </label>
                    <input
                        type="text"
                        placeholder="https://exemplo.com/imagem.jpg"
                        value={produto.imagem || ""}
                        onChange={(e) => setProduto({ ...produto, imagem: e.target.value })}
                        className="w-full p-3 rounded-2xl border border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
                    />

                    {produto.imagem && (
                        <div className="mt-4">
                            <img
                                src={produto.imagem}
                                alt="Preview"
                                className="h-32 w-auto object-cover rounded-md border"
                            />
                        </div>
                    )}

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="saudavel"
                            checked={produto.saudavel}
                            onChange={atualizarEstado}
                        />
                        Saudável
                    </label>

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="disponibilidade"
                            checked={produto.disponibilidade}
                            onChange={atualizarEstado}
                        />
                        Disponível
                    </label>

                    <div className="flex justify-center mt-6">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`px-12 py-3 rounded-2xl font-bold text-base transition-colors ${
                                isLoading
                                    ? "bg-gray-400 text-white cursor-not-allowed"
                                    : "bg-[#fa7143] text-white hover:bg-[#e85c2d]"
                            }`}
                        >
                            {isLoading ? <SyncLoader size={8} color="#fff" /> : "Salvar Alterações"}
                        </button>
                    </div>
                </form>
                </div>
            </div>
        </div>
    );
};

export default ModalAtualizarProduto;
