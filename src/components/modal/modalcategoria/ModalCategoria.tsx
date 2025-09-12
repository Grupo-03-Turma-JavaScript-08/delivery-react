import React, { useState } from "react";
import { criarCategoria } from "../../../services/Services.ts";
import {ToastAlerta} from "../../../utils/ToastAlert.ts";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const ModalCadastrarCategoria: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    const [categoria, setCategoria] = useState({
        descricao: "",
        imagem: "",
    });

    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    function atualizarCategoria(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const {name, value } = e.target;
        setCategoria({
            ...categoria,
            [name]: value,
        });
    }

    async function cadastrarCategoria(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        try {
            console.log(categoria);
            await criarCategoria(categoria);
            ToastAlerta("Categoria cadastrada com sucesso!", "sucesso");
            onClose();
        } catch (erro) {
            ToastAlerta("Erro ao cadastrar categoria.", "erro");
            console.error("Erro ao cadastrar categoria:", erro);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4
      bg-black/30 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-categoria-title"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-3xl shadow-2xl
                p-4 md:p-6 max-w-lg w-full
                max-h-[90vh]
                relative border-4 [border-color:#fa7143]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
                    onClick={onClose}
                    aria-label="Fechar modal"
                >
                    &times;
                </button>

                <h1
                    id="modal-categoria-title"
                    className="text-3xl font-bold text-[#fa7143] mb-6 text-center"
                >
                    Cadastrar Categoria
                </h1>


                <form className="space-y-4" onSubmit={cadastrarCategoria}>
                    <div className="text-left">
                        <label className="block text-base font-medium text-gray-800 mb-2">
                            Nome da categoria
                        </label>
                        <input
                            type="text"
                            name="descricao"
                            value={categoria.descricao}
                            onChange={atualizarCategoria}
                            className="w-full p-3 rounded-2xl border border-gray-400
                            focus:outline-none focus:ring-2 focus:ring-amber-600
                            focus:border-transparent bg-white"
                            required
                        />
                        <label className="block mb-2 font-medium text-gray-700">
                            Foto (URL):
                        </label>
                        <input
                            type="text"
                            placeholder="https://exemplo.com/imagem.jpg"
                            value={categoria.imagem || ""}
                            onChange={(e) => setCategoria({ ...categoria, imagem: e.target.value })}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#fa7143] focus:outline-none"
                        />

                        {categoria.imagem && (
                            <div className="mt-4">
                                <img
                                    src={categoria.imagem}
                                    alt="Preview"
                                    className="h-32 w-auto object-cover rounded-md border"
                                />
                            </div>
                        )}
                    </div>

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
                            {isLoading ? "Salvando..." : "Cadastrar"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalCadastrarCategoria;
