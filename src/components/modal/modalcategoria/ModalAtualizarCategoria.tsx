import React, { useState, useEffect } from "react";
import { atualizarCategoria, buscarCategoriaId } from "../../../services/Services.ts";
import SyncLoader from "react-spinners/SyncLoader";
import {ToastAlerta} from "../../../utils/ToastAlert.ts";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    categoriaId: number | null;
    recarregar: () => Promise<void>;
};

const ModalAtualizarCategoria: React.FC<Props> = ({ isOpen, onClose, categoriaId, recarregar }) => {
    const [descricao, setDescricao] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (categoriaId && isOpen) {
            buscarCategoriaId(categoriaId).then((data) => setDescricao(data.descricao));
        }
    }, [categoriaId, isOpen]);

    if (!isOpen) return null;

    async function salvarAlteracoes(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        try {
            // @ts-ignore
            await atualizarCategoria({ id: categoriaId, descricao });
            ToastAlerta("Categoria atualizada com sucesso!", "sucesso");
            await recarregar();
            onClose();
        } catch (erro) {
            ToastAlerta("Erro ao atualizar categoria.", "erro");
            console.error("Erro:", erro);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-white/10 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-3xl shadow-2xl p-6 max-w-md w-full relative border-4 [border-color:#fa7143]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
                    onClick={onClose}
                >
                    &times;
                </button>

                <h2 className="text-2xl font-bold text-center text-[#fa7143] mb-4">
                    Editar Categoria
                </h2>

                <form onSubmit={salvarAlteracoes} className="space-y-4">
                    <input
                        type="text"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        placeholder="Nome da categoria"
                        className="w-full p-3 rounded-2xl border border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        required
                    />

                    <div className="flex justify-center">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`px-12 py-3 rounded-2xl font-bold text-base transition-colors ${
                                isLoading
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-[#fa7143] text-white hover:bg-[#e85c2d]"
                            }`}
                        >
                            {isLoading ? <SyncLoader size={8} color="#fff" /> : "Salvar"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalAtualizarCategoria;
