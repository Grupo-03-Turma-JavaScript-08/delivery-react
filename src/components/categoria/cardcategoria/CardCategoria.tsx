import type { JSX } from "react";
import { FaAppleAlt, FaCocktail, FaHamburger, FaIceCream } from "react-icons/fa";
import '../../../App.css'


type Categoria = {
    id: number;
    descricao: string;
    icone: JSX.Element;

};

const categorias: Categoria[] = [
    { id: 1, descricao: "Hambúrgueres", icone: <FaHamburger size={32} /> },
    { id: 2, descricao: "Bebidas", icone: <FaCocktail size={32} /> },
    { id: 3, descricao: "Sobremesas", icone: <FaIceCream size={32} /> },
    { id: 4, descricao: "Saudáveis", icone: <FaAppleAlt size={32} /> },
];

function CardCategoria() {
    return (
        <div className="w-full">
            <h2 className="dm-sans text-center text-2xl text-center pt-5 text-gray-700 font-extralight mb-4"style={{ color: '#fa7143ff' }}>
                Categorias
            </h2>

            <div className="flex justify-center gap-6">
                {categorias.map((cat) => (
                    <div
                        key={cat.id}
                        className="flex flex-col items-center bg-white p-4 w-50 rounded-xl shadow-sm cursor-pointer hover:scale-105 transition-transform"
                    >
                        <div className="w-20 h-20 flex items-center justify-center rounded-full shadow-md" style={{ background: '#FFDB64' }}>
                            {cat.icone}
                        </div>

                        <span className="mt-2 text-sm font-medium text-gray-800">
                            {cat.descricao}
                        </span>
                    </div>
                ))}
            </div>
        </div>

    );
}
export default CardCategoria
