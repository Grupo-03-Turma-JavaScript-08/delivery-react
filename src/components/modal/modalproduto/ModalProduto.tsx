import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import SyncLoader from "react-spinners/SyncLoader";
import {ToastAlerta} from "../../../utils/ToastAlert.ts";
import {criarProduto} from "../../../services/Services.ts";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const ModalCadastrarProduto: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    const [produto, setProduto] = useState({
        nome: "",
        categoria: "",
        preco: 0,
        validade: "",
        saudavel: false,
        disponibilidade: true,
        imagem: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    if (!isOpen) {

        return null;
    }

    function atualizarProduto(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        // @ts-ignore
        const { name, value, type, checked } = e.target;

        setProduto({
            ...produto,
            [name]:
                type === "checkbox"
                    ? checked
                    : name === "preco"
                        ? Number(value)
                        : value,
        });
    }

    async function cadastrarProduto(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        try {
            console.log(produto)

            await criarProduto(produto);
            ToastAlerta("Produto cadastrado com sucesso!", "sucesso");
            onClose();
        } catch (erro) {
            ToastAlerta("Erro ao cadastrar produto.", "erro");
            console.error("Erro ao cadastrar produto:", erro);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4
      bg-white/10 backdrop-blur-sm pointer-events-none"
        >
            <div
                className="
        bg-white rounded-3xl shadow-2xl
        p-4 md:p-6 pl-[25px]
        max-w-lg w-full
        relative pointer-events-auto
        border-2 [border-color:#fa7143]
      "
            >
                <button
                    className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
                    onClick={onClose}
                    aria-label="Fechar modal"
                >
                    &times;
                </button>

                <h1 className="text-3xl font-bold text-[#fa7143] mb-6 text-center">
                    Cadastrar Produto
                </h1>

                <div className="max-h-[75vh] overflow-y-auto pr-2">
                    <form className="space-y-4" onSubmit={cadastrarProduto}>
                        <div className="text-left">
                            <label className="block text-base font-medium text-gray-800 mb-2">
                                Nome:
                            </label>
                            <input
                                type="text"
                                name="nome"
                                value={produto.nome}
                                onChange={atualizarProduto}
                                className="w-full p-3 rounded-2xl border border-gray-400
                                focus:outline-none focus:ring-2 focus:ring-amber-600
                                focus:border-transparent bg-white"
                                required
                            />
                        </div>
                        <div className="text-left">
                            <label className="block text-base font-medium text-gray-800 mb-2">
                                Categoria:
                            </label>
                            <input
                                type="text"
                                name="categoria"
                                value={produto.categoria}
                                onChange={atualizarProduto}
                                className="w-full p-3 rounded-2xl border border-gray-400
                focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
                                required
                            />
                        </div>

                        {/* Preço */}
                        <div className="text-left">
                            <label className="block text-base font-medium text-gray-800 mb-2">
                                Preço:
                            </label>
                            <input
                                type="number"
                                name="preco"
                                value={produto.preco}
                                onChange={atualizarProduto}
                                className="w-full p-3 rounded-2xl border border-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-amber-600
                                    focus:border-transparent bg-white"
                                required
                            />
                        </div>

                        {/* Validade */}
                        <div className="text-left">
                            <label className="block text-base font-medium text-gray-800 mb-2">
                                Validade:
                            </label>
                            <input
                                type="date"
                                name="validade"
                                value={produto.validade}
                                onChange={atualizarProduto}
                                className="w-full p-3 rounded-2xl border border-gray-400
                focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
                            />
                        </div>

                        {/* Foto URL */}
                        <label className="block mb-2 font-medium text-gray-700">
                            Foto (URL):
                        </label>
                        <input
                            type="text"
                            placeholder="https://exemplo.com/imagem.jpg"
                            value={produto.imagem || ""}
                            onChange={(e) => setProduto({ ...produto, imagem: e.target.value })}
                            onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src = imagemGenerica;
                                atualizarProduto({
                                    ...produto,
                                    imagem: imagemGenerica
                                })
                            }}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#fa7143] focus:outline-none"
                        />

                        {/* Preview opcional */}
                        {produto.fotoUrl && (
                            <div className="mt-4">
                                <img
                                    src={produto.fotoUrl}
                                    alt="Preview"
                                    className="h-32 w-auto object-cover rounded-md border"
                                />
                            </div>
                        )}

                        {/* Saudável */}
                        <div className="text-left">
                            <label className="flex items-center cursor-pointer text-base font-medium text-gray-800 gap-3">
                                Saudável:
                                <input
                                    type="checkbox"
                                    name="saudavel"
                                    checked={produto.saudavel}
                                    onChange={atualizarProduto}
                                    className="hidden"
                                />
                                <div className="w-8 h-8 flex items-center justify-center border-2 border-[#fa7143] rounded-md">
                                    <AnimatePresence>
                                        {produto.saudavel && (
                                            <motion.span
                                                initial={{ scale: 0, opacity: 0, y: 10 }}
                                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                                exit={{ scale: 0, opacity: 0, y: -10 }}
                                                transition={{ duration: 0.4, ease: "easeOut" }}
                                            >
                                                🌱
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </label>
                        </div>

                        {/* Disponibilidade */}
                        <div className="text-left">
                            <label className="flex items-center cursor-pointer text-base font-medium text-gray-800 gap-3">
                                Disponibilidade:
                                <input
                                    type="checkbox"
                                    name="disponibilidade"
                                    checked={produto.disponibilidade}
                                    onChange={atualizarProduto}
                                    className="hidden"
                                />
                                <div className="w-8 h-8 flex items-center justify-center border-2 border-[#fa7143] rounded-md">
                                    <AnimatePresence>
                                        {produto.disponibilidade && (
                                            <motion.span
                                                initial={{ scale: 0, opacity: 0, y: 10 }}
                                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                                exit={{ scale: 0, opacity: 0, y: -10 }}
                                                transition={{ duration: 0.4, ease: "easeOut" }}
                                            >
                                                ✔️
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </label>
                        </div>

                        {/* Botão */}
                        <div className="flex justify-center mt-6">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`px-12 py-3 rounded-2xl font-bold text-base transition-colors ${
                                    isLoading
                                        ? "bg-gray-400 text-white cursor-not-allowed"
                                        : "bg-[#fa7143] text-white hover:bg-amber-900"
                                }`}
                            >
                                {isLoading ? (
                                    <div className="flex justify-center">
                                        <SyncLoader color="#fff" size={8} />
                                    </div>
                                ) : (
                                    "Cadastrar"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ModalCadastrarProduto;
