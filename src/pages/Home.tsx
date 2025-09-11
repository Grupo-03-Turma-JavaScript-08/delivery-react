import { FaSearch } from "react-icons/fa";

function Home() {
  return (
    <div className="ml-32 p-6"> {/* margem para a navbar */}
      
      {/* 🔍 Barra de pesquisa com lupa */}
      <div className="mb-6 max-w-xl w-full">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
            <FaSearch />
          </span>
          <input
            type="text"
            placeholder="Pesquisar produtos..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>
    </div>
    </div>
  );
}

export default Home;
