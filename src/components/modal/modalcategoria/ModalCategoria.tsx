import React from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const ModalCadastrarCategoria: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-categoria-title"
      onClick={onClose} // fecha ao clicar fora
    >
      <div
        className="bg-white rounded-3xl shadow-2xl p-4 md:p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()} // impede fechar ao clicar dentro
      >
        {/* Botão de fechar */}
        <button
          className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
          onClick={onClose}
          aria-label="Fechar modal"
        >
          &times;
        </button>

        <h1
          id="modal-categoria-title"
          className="text-3xl font-bold text-amber-800 mb-6 text-center"
        >
          Cadastrar Categoria
        </h1>

        <form className="space-y-4">
          {/* Descrição */}
          <div className="text-left">
            <label className="block text-base font-medium text-gray-800 mb-2">
              Descrição
            </label>
            <textarea
              className="w-full p-3 rounded-2xl border-2 border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
              rows={4}
            ></textarea>
          </div>

          {/* Preço */}
          <div className="text-left">
            <label className="block text-base font-medium text-gray-800 mb-2">
              Preço
            </label>
            <input
              type="text"
              className="w-full p-3 rounded-2xl border-2 border-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
            />
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="px-12 py-3 rounded-2xl bg-amber-800 text-white font-bold text-base hover:bg-amber-900 transition-colors"
            >
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalCadastrarCategoria;
