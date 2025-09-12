import React, { useState } from "react";
import { deletarProduto } from "../../../services/Services.ts";
import SyncLoader from "react-spinners/SyncLoader";
import {ToastAlerta} from "../../../utils/ToastAlert.ts";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    produtoId: number | null;
};

const ModalDeletarProduto: React.FC<ModalProps> = ({ isOpen, onClose, produtoId }) => {
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    async function confirmarDelete() {
        if (!produtoId) return;
        setIsLoading(true);
        try {
            await deletarProduto(produtoId);
            ToastAlerta("Produto deletado com sucesso!", "sucesso");
            onClose();
        } catch (erro) {
            ToastAlerta("Erro ao deletar produto.", "erro");
            console.error("Erro:", erro);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/30 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-3xl shadow-2xl p-6 max-w-md w-full relative border-4 [border-color:#fa7143]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
                    onClick={onClose}
                    aria-label="Fechar modal"
                >
                    &times;
                </button>

                <h2 className="text-2xl font-bold text-center text-[#fa7143] mb-4">
                    Confirmar Exclusão
                </h2>
                <p className="text-center text-gray-700 mb-6">
                    Tem certeza que deseja deletar este produto? Esta ação não poderá ser desfeita.
                </p>

                <div className="flex justify-center gap-4">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 rounded-2xl bg-gray-300 text-gray-800 font-semibold hover:bg-gray-400"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={confirmarDelete}
                        disabled={isLoading}
                        className={`px-6 py-2 rounded-2xl font-bold text-white ${
                            isLoading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-red-600 hover:bg-red-700"
                        }`}
                    >
                        {isLoading ? <SyncLoader size={8} color="#fff" /> : "Deletar"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalDeletarProduto;
