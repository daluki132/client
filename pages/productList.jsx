import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { listProducts } from '../services/produtoService';
import { Link } from 'react-router-dom';

export default function ProductsList() {
 // Estado para guardar o texto digitado na pesquisa
 const [pesquisa, setPesquisa] = useState('');

 const { data, isLoading, error } = useQuery({
   queryKey: ['produto'],
   queryFn: listProducts,
 });

 if (isLoading) return <p style={{textAlign: 'center', color: '#9ca3af', padding: '20px'}}>Carregando estoque...</p>;
 if (error) return <p style={{textAlign: 'center', color: '#f85149', padding: '20px'}}>Erro ao carregar produtos</p>;

 // Filtragem dinâmica: busca no nome ou nas categorias do produto (ignora maiúsculas/minúsculas)
 const produtosFiltrados = data?.filter((produto) => {
   const termo = pesquisa.toLowerCase();
   const buscaNome = produto.name?.toLowerCase().includes(termo);
   const buscaTipo = produto.productType?.some(type => type.toLowerCase().includes(termo));
   
   return buscaNome || buscaTipo;
 });

 return (
   <div>
     <h1>Controle de Estoque</h1>
     <p className="subtitulo">Total de itens no sistema: <strong>{data?.length || 0}</strong></p>
     
     {/* Nova Barra de Pesquisa */}
     <div className="container-pesquisa">
       <input 
         type="text"
         placeholder="🔍 Pesquisar por nome ou categoria..."
         value={pesquisa}
         onChange={(e) => setPesquisa(e.target.value)}
         className="input-pesquisa"
       />
     </div>

     <div className="card-container">
       <table className="tabela-estoque">
         <thead>
           <tr>
             <th>Item</th>
             <th>Categorias</th>
             <th>Preço</th>
             <th style={{textAlign: 'center'}}>Ações</th>
           </tr>
         </thead>
         <tbody>
           {produtosFiltrados?.map((produto) => (
             <tr key={produto._id}>
               <td className="nome-produto">{produto.name}</td>
               <td>
                 <div className="badge-container">
                   {produto.productType.map((type, idx) => (
                     <span key={idx} className="badge">{type}</span>
                   ))}
                 </div>
               </td>
               <td className="preco-produto">R$ {Number(produto.price).toFixed(2)}</td>
               <td style={{textAlign: 'center'}}>
                 <Link to={`/estoque/${produto._id}`} className="btn btn-table-edit">
                   ✏️ Editar
                 </Link>
               </td>
             </tr>
           ))}
         </tbody>
       </table>
       
       {/* Feedback caso a busca não encontre nada */}
       {produtosFiltrados?.length === 0 && (
         <p style={{textAlign: 'center', color: '#8b949e', margin: '20px 0 0 0'}}>
           Nenhum produto encontrado para "{pesquisa}".
         </p>
       )}
     </div>
   </div>
 );
}