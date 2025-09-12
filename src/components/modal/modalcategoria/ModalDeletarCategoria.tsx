import React, { useState } from "react";
import { deletarCategoria } from "../../../services/Services.ts";
import SyncLoader from "react-spinners/SyncLoader";
import {ToastAlerta} from "../../../utils/ToastAlert.ts";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    categoriaId: number | null;
    recarregar: () => Promise<void>;
};

const ModalDeletarCategoria: React.FC<Props> = ({ isOpen, onClose, categoriaId, recarregar }) => {
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    async function confirmarDelete() {
        if (!categoriaId) return;
        setIsLoading(true);
        try {
            await deletarCategoria(categoriaId);
            ToastAlerta("Categoria deletada com sucesso!", "sucesso");
            await recarregar();
            onClose();
        } catch (erro) {
            ToastAlerta("Erro ao deletar categoria.", "erro");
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
                    Confirmar Exclusão
                </h2>
                <p className="text-center text-gray-700 mb-6">
                    Tem certeza que deseja deletar esta categoria? Essa ação não poderá ser desfeita.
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

export default ModalDeletarCategoria;
