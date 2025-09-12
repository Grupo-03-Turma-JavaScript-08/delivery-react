import { Link } from 'react-router-dom';
import logo from '../../assets/img/logo.png'

import {
    FaHome,
    FaBell,
    FaShoppingBag,
    FaHeart,
    FaFacebookF,
    FaTwitter,
    FaInstagram,
} from 'react-icons/fa';
import { GiFruitBowl } from 'react-icons/gi';

const Navbar = () => {
    return (
        <aside className="fixed top-0 left-0 h-full w-32 bg-[#FFDB64] flex flex-col justify-between items-center py-10">
            <Link to="/" className="flex flex-col items-center">
                <img
                    src={logo}
                    alt="ChefOnline"
                    className="w-24 h-auto object-contain"
                />
            </Link>

            <nav className="flex flex-col gap-6 mt-10">
                <Link to="/" className="flex flex-col items-center text-black text-xs hover:text-gray-800">
                    <FaHome size={24} />
                    <span>Home</span>
                </Link>

                <Link to="/produtos" className="flex flex-col items-center text-black text-xs hover:text-gray-800">
                    <FaBell size={24} />
                    <span>Produtos</span>
                </Link>

                <Link to="/produtossaudaveis" className="flex flex-col items-center text-black text-xs">
                    <GiFruitBowl size={24} />
                    <span>Saudáveis</span>
                </Link>

                <Link to="/categorias" className="flex flex-col items-center text-black text-xs">
                    <FaShoppingBag size={24} />
                    <span>Categorias</span>
                </Link>

                <Link to="/favoritos" className="flex flex-col items-center text-black text-xs">
                    <FaHeart size={24} />
                    <span>Favoritos</span>
                </Link>
            </nav>

            <footer className="flex flex-col items-center gap-2">
                <div className="flex flex-row items-center gap-4">
                    <FaFacebookF size={18} className="text-black" />
                    <FaTwitter size={18} className="text-black" />
                    <FaInstagram size={18} className="text-black" />
                </div>
                <span className="text-[10px] text-black mt-2">&copy; {new Date().getFullYear()}, ChefOnline, Inc</span>
            </footer>
        </aside>
    );
};

export default Navbar;
