import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductsList from '../pages/productList';
import ProductForm from "../components/productForm";

export default function App() {
 return (
   <BrowserRouter>
     {/* Menu de navegação superior minimalista e centralizado */}
     <header className="header-menu">
       <div className="logo">EstoquePro</div>
       <nav className="nav-links">
         <Link to="/">📦 Ver Estoque</Link>
         <Link to="/estoque" className="active-btn">➕ Novo Item</Link>
       </nav>
     </header>

     {/* Miolo estruturado que renderiza os componentes no centro */}
     <main style={{ width: '100%' }}>
       <Routes>
         <Route path="/" element={<ProductsList />} />
         <Route path="/estoque" element={<ProductForm />} />
         <Route path="/estoque/:id" element={<ProductForm />} />
       </Routes>
     </main>
   </BrowserRouter>
 );
}