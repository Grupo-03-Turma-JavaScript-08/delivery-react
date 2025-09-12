import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Navbar from "./components/navbar/Navbar";
import ListaCategoria from "./pages/Categorias";
import ListaProdutos from "./pages/ListaProdutos";
import ProdutosSaudaveis from "./pages/ProdutosSaudaveis";
import Favoritos from "./pages/Favoritos";
import { ToastContainer } from "react-toastify";

function App() {
    return (
        <>
            <ToastContainer />
            <BrowserRouter>
                <Navbar />
                <div className="min-h-[80vh]">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/categorias" element={<ListaCategoria />} />
                        <Route path="/produtos" element={<ListaProdutos />} />
                        <Route path="/produtossaudaveis" element={<ProdutosSaudaveis />} />
                        <Route path="/favoritos" element={<Favoritos />} />
                    </Routes>
                </div>

            </BrowserRouter>
        </>
    );
}

export default App;

