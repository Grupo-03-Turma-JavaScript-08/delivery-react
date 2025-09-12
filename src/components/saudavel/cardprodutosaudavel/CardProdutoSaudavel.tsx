import { useState } from "react";

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  imagem: string;
  categoria: string;
};

const produtos: Produto[] = [
  {
    id: 1,
    nome: "Salada",
    descricao: "Salada mista",
    preco: "R$24,00",
    imagem: "https://placehold.co/300x200/fff/000?text=Salada",
    categoria: "saudavel",
  },
  {
    id: 2,
    nome: "Suco",
    descricao: "Natural",
    preco: "R$12,00",
    imagem: "https://placehold.co/300x200/fff/000?text=Suco",
    categoria: "saudavel",
  },
  {
    id: 3,
    nome: "Suco",
    descricao: "Natural",
    preco: "R$12,00",
    imagem: "https://placehold.co/300x200/fff/000?text=Suco",
    categoria: "saudavel",
  }
];

const CardProdutoSaudavel = () => {
  const [favoritos, setFavoritos] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  // 👉 Aqui filtramos os produtos saudáveis
  const produtosSaudaveis = produtos.filter(p => p.categoria === "saudavel");

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h2
        className="dm-sans text-center text-2xl text-center pt-5 text-gray-700 font-extralight mb-4"
        style={{ color: "#fa7143ff" }}
      >
        Produtos Saudáveis
      </h2>

      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 280px))",
          justifyContent: "center",
        }}
      >
        {produtosSaudaveis.map((produto) => (
          <div
            key={produto.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden font-sans hover:scale-105 transition-transform"
            style={{ maxWidth: "280px" }}
          >
            <div className="w-full h-44 overflow-hidden">
              <img
                src={produto.imagem}
                alt={produto.nome}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    {produto.nome}
                  </h2>
                  <p className="text-sm text-gray-600">{produto.descricao}</p>
                </div>
                <button
                  onClick={() => toggleFavorite(produto.id)}
                  className="focus:outline-none"
                  aria-label={`Favoritar ${produto.nome}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={favoritos.includes(produto.id) ? "#ef4444" : "none"}
                    stroke={
                      favoritos.includes(produto.id) ? "none" : "#ef4444"
                    }
                    strokeWidth="2"
                    className="w-6 h-6 transition-colors duration-200"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                      2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 
                      14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 
                      6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>

              <p className="text-lg font-semibold text-gray-800 mb-4">
                {produto.preco}
              </p>

              <div className="flex space-x-3">
                <button className="flex-1 px-3 py-2 rounded-xl bg-[#FFDB64] text-amber-900 font-semibold text-sm hover:bg-amber-500 transition shadow">
                  Editar
                </button>
                <button className="flex-1 px-3 py-2 rounded-xl bg-amber-800 text-white font-semibold text-sm hover:bg-amber-900 transition shadow">
                  Deletar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardProdutoSaudavel;
