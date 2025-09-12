import { useState } from "react";
import ModalAtualizarCategoria from "../../modal/modalcategoria/ModalAtualizarCategoria";
import ModalDeletarCategoria from "../../modal/modalcategoria/ModalDeletarCategoria";
import caixa from "../../../assets/img/caixa.png"

type Categoria = {
    id: number;
    descricao: string | Categoria;
};

type Props = {
    categorias: Categoria[];
    recarregar: () => Promise<void>;
};

function CardCategoria({ categorias, recarregar }: Props) {
    const [abrirEditar, setAbrirEditar] = useState(false);
    const [abrirDeletar, setAbrirDeletar] = useState(false);
    const [categoriaSelecionada, setCategoriaSelecionada] = useState<number | null>(null);

    return (

        <div className="w-full">
            <h2
                className="dm-sans text-center text-2xl pt-5 text-gray-700 font-extralight mb-4"
                style={{ color: "#fa7143ff" }}
            >
                Categorias
            </h2>

            <div className="flex justify-center gap-6 flex-wrap">
                {categorias.map((cat) => (
                    <div
                        key={cat.id}
                        className="flex flex-col items-center bg-white p-4 w-50 rounded-xl shadow-sm cursor-pointer hover:scale-105 transition-transform"
                    >
                        <img
                            src={caixa}
                            className="w-20 h-20 flex items-center justify-center rounded-full shadow-md"
                            style={{ background: "#FFDB64" }}
                            title="Mó trampo fazer com imagens dinâmicas"
                        />

                        <span className="mt-2 text-sm font-medium text-gray-800">
              {cat.descricao}
            </span>

                        <div className="flex gap-2 mt-3">
                            <button
                                onClick={() => {
                                    setCategoriaSelecionada(cat.id);
                                    setAbrirEditar(true);
                                }}
                                className="px-3 py-1 rounded-lg bg-yellow-400 text-sm font-semibold hover:bg-yellow-500"
                            >
                                Editar
                            </button>
                            <button
                                onClick={() => {
                                    setCategoriaSelecionada(cat.id);
                                    setAbrirDeletar(true);
                                }}
                                className="flex-1 px-3 py-2 rounded-xl bg-amber-800 text-white font-semibold text-sm hover:bg-amber-900 transition shadow"

                            >
                                Deletar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <hr className="my-8 border-t-1 border-gray-300 w-3/4 mx-auto" />

            <ModalAtualizarCategoria
                isOpen={abrirEditar}
                onClose={() => setAbrirEditar(false)}
                categoriaId={categoriaSelecionada}
                recarregar={recarregar}
            />

            <ModalDeletarCategoria
                isOpen={abrirDeletar}
                onClose={() => setAbrirDeletar(false)}
                categoriaId={categoriaSelecionada}
                recarregar={recarregar}
            />
        </div>
    );
}

export default CardCategoria;
