import { FaSearch } from "react-icons/fa";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useState, useEffect } from "react";

import CardCategoria from "../components/categoria/cardcategoria/CardCategoria";
import ModalCadastrarProduto from "../components/modal/modalproduto/ModalProduto";
import ModalCadastrarCategoria from "../components/modal/modalcategoria/ModalCategoria";
import CardProduto from "../components/produto/cardproduto/CardProduto";

import { buscarProdutos, buscarCategorias } from "../services/Services.ts";
import type { Produto } from "../models/Produto.ts";
import type { Categoria } from "../models/Categoria.ts";

function Home() {
    const [showModalProduto, setShowModalProduto] = useState(false);
    const [showModalCategoria, setShowModalCategoria] = useState(false);

    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    const [pesquisa, setPesquisa] = useState("");

    async function carregarProdutos() {
        try {
            const lista = await buscarProdutos();
            setProdutos(
                lista.map((p) => ({
                    ...p,
                    id: Number(p.id),
                    preco: Number(p.preco),
                }))
            );
        } catch (erro) {
            console.error("Erro ao carregar produtos:", erro);
        }
    }

    async function carregarCategorias() {
        try {
            const lista = await buscarCategorias();
            setCategorias(lista.map((c) => ({ ...c, id: Number(c.id) })));
        } catch (erro) {
            console.error("Erro ao carregar categorias:", erro);
        }
    }

    useEffect(() => {
        carregarProdutos();
        carregarCategorias();
    }, []);

    // ✅ filtro aplicado localmente
    const produtosFiltrados = produtos.filter(
        (p) =>
            p.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
            p.categoria?.descricao?.toLowerCase().includes(pesquisa.toLowerCase())
    );

    const categoriasFiltradas = categorias.filter((c) =>
        c.descricao.toLowerCase().includes(pesquisa.toLowerCase())
    );

    return (
        <>
            {/* Modais */}
            <ModalCadastrarProduto
                isOpen={showModalProduto}
                onClose={() => {
                    setShowModalProduto(false);
                    carregarProdutos();
                }}
            />
            <ModalCadastrarCategoria
                isOpen={showModalCategoria}
                onClose={() => {
                    setShowModalCategoria(false);
                    carregarCategorias();
                }}
            />

            <div className="ml-32 p-6">
                <div className="max-w-4xl mx-auto">
                    {/* Barra de pesquisa */}
                    <div className="mb-6 w-full">
                        <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <FaSearch />
              </span>
                            <input
                                type="text"
                                placeholder="Pesquisar produtos ou categorias..."
                                value={pesquisa}
                                onChange={(e) => setPesquisa(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>
                    </div>

                    {/* Carrossel */}
                    <div className="rounded-lg overflow-hidden shadow-md">
                        <Carousel
                            autoPlay
                            infiniteLoop
                            showThumbs={false}
                            showStatus={false}
                            interval={3000}
                            swipeable
                            emulateTouch
                        >
                            <div className="relative h-64 w-full">
                                <img
                                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
                                    alt="Produtos Saudáveis"
                                    className="object-cover h-full w-full"
                                />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <h2
                                        className="text-3xl font-bold text-center px-4 drop-shadow-lg leading-snug"
                                        style={{ color: "#fa7143ff" }}
                                    >
                                        Produtos saudáveis com mais de <br />
                                        30% de desconto na próxima semana!
                                    </h2>
                                </div>
                            </div>

                            <div className="relative h-64 w-full">
                                <img
                                    src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                                    alt="Banner 2"
                                    className="object-cover h-64 w-full"
                                />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <h2
                                        className="text-2xl font-semibold text-center px-4"
                                        style={{ color: "#fa7143ff" }}
                                    >
                                        Oferta imperdível de hambúrgueres artesanais!
                                    </h2>
                                </div>
                            </div>

                            <div className="relative h-64 w-full">
                                <img
                                    src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
                                    alt="Banner 3"
                                    className="object-cover h-64 w-full"
                                />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <h2
                                        className="text-2xl font-semibold text-center px-4"
                                        style={{ color: "#fa7143ff" }}
                                    >
                                        Descontos quentinhos saindo do forno!
                                    </h2>
                                </div>
                            </div>
                        </Carousel>
                    </div>

                    {/* Botões */}
                    <div className="flex justify-center gap-4 mt-6">
                        <button
                            onClick={() => setShowModalProduto(true)}
                            className="bg-[#fa7143] text-white px-6 py-2 rounded-md hover:bg-[#e45e33] transition transform hover:scale-105 cursor-pointer"
                        >
                            Cadastrar produto
                        </button>
                        <button
                            onClick={() => setShowModalCategoria(true)}
                            className="border border-[#fa7143] text-[#fa7143] px-6 py-2 rounded-md hover:bg-[#fa7143] hover:text-white transition transform hover:scale-105 cursor-pointer"
                        >
                            Cadastrar categoria
                        </button>
                    </div>
                </div>

                {/* ✅ envia filtrados */}
                <CardCategoria categorias={categoriasFiltradas} recarregar={carregarCategorias} />
                <CardProduto produtos={produtosFiltrados} recarregar={carregarProdutos} />
            </div>
        </>
    );
}

export default Home;
