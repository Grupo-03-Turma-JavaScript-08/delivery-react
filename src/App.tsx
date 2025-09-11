import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Navbar from './components/navbar/Navbar'
import ListaCategoria from './pages/Categorias'

function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar />
          <div className="min-h-[80vh]">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categorias" element={<ListaCategoria/>} />
            </Routes>  
          </div>
      {/* <Footer/>  */}
    </BrowserRouter>   
    </>
  )
}

export default App
