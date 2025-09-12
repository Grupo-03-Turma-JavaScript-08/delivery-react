import { FaSearch } from "react-icons/fa";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import CardCategoria from "../components/categoria/cardcategoria/CardCategoria";
import { useState } from "react";
import ModalCadastrarProduto from "../components/modal/modalproduto/ModalProduto";
import ModalCadastrarCategoria from "../components/modal/modalcategoria/ModalCategoria";
import CardProduto from "../components/produto/cardproduto/CardProduto";

function Home() {
    const [showModal, setShowModal] = useState(false);
    const [isModalCategoriaOpen, setModalCategoriaOpen] = useState(false);


    return (
        <>
        {/* Modal */}
      <ModalCadastrarProduto isOpen={showModal} onClose={() => setShowModal(false)} />
    <ModalCadastrarCategoria isOpen={isModalCategoriaOpen} onClose={() => setModalCategoriaOpen(false)} />
        <div className="ml-32 p-6"> {/* margem para a navbar */}

            {/* Container centralizado */}
            <div className="max-w-4xl mx-auto">

                {/* Barra de pesquisa com lupa */}
                <div className="mb-6 w-full">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                            <FaSearch />
                        </span>
                        <input
                            type="text"
                            placeholder="Pesquisar produtos..."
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

                            {/* Camada escura transparente com texto */}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <h2 className="text-2xl font-semibold text-center px-4" style={{ color: '#fa7143ff' }}>
                                    Produtos saudáveis com mais de 30% de desconto na próxima semana!
                                </h2>
                            </div>
                        </div>
                        <div className="relative h-64 w-full">
                            <img
                                src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                                alt="Banner 2"
                                className="object-cover h-64 w-full"
                            />
                            {/* Camada escura transparente com texto */}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <h2 className="text-2xl font-semibold text-center px-4" style={{ color: '#fa7143ff' }}>
                                    Oferta imperdível de hambúrgueres artesanais!
                                </h2>
                            </div>
                        </div>
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
                                alt="Banner 3"
                                className="object-cover h-64 w-full"
                            />
                            {/* Camada escura transparente com texto */}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <h2 className="text-2xl font-semibold text-center px-4" style={{ color: '#fa7143ff' }}>
                                    Descontos quentinhos saindo do forno!
                                </h2>
                            </div>
                        </div>
                    </Carousel>
                </div>
                {/* Botões abaixo do card de categoria */}
                <div className="flex justify-center gap-4 mt-6">
                <button onClick={() => setShowModal(true)} className="bg-[#fa7143] text-white px-6 py-2 rounded-md hover:bg-[#e45e33] transition transition-transform transform hover:scale-105 cursor-pointer" >
                    Cadastrar produto
                </button>
                <button onClick={() => setModalCategoriaOpen(true)} className="border border-[#fa7143] text-[#fa7143] px-6 py-2 rounded-md hover:bg-[#fa7143] hover:text-white transition transition-transform transform hover:scale-105 cursor-pointer">
                    Cadastrar categoria
                </button>
                </div>

            </div>
            <CardCategoria/>

            <CardProduto/>
        </div>
        </>
    );
}

export default Home;
