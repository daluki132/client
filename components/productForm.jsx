import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router-dom";
import { createProducts, getProducts, updateProducts, deleteProducts } from "../services/produtoService";

export default function ProductForm() {
    const { register, handleSubmit, reset, setValue } = useForm();
    const { id } = useParams();
    const navigate = useNavigate();

    // Mutação para Criar
    const { mutate: create } = useMutation({
       mutationFn: createProducts,
       onSuccess: () => { 
         alert("Produto cadastrado com sucesso!"); 
         reset(); 
         navigate("/"); 
       },
       onError: () => { alert("Erro ao cadastrar Produto"); },
    });

    // Mutação para Atualizar
    const { mutate: update } = useMutation({
      mutationFn: ({id, data}) => updateProducts(id, data),
      onSuccess: () => { 
        alert("Produto editado com sucesso!"); 
        reset(); 
        navigate("/"); 
      },
      onError: () => { alert("Erro ao editar Produto"); },
    });

    // Mutação para Deletar
    const { mutate: remove, isPending: isDeleting } = useMutation({
      mutationFn: deleteProducts,
      onSuccess: () => { 
        alert("Produto excluído com sucesso!"); 
        navigate("/"); 
      },
      onError: () => { alert("Erro ao excluir Produto"); },
    });

    function onSubmit(data) {
      if (id) {
        update({id, data});
      } else {
        create(data);
      }
    }

    function handleDelete() {
        if (!id) return;
        if (window.confirm("Deseja mesmo excluir este produto permanentemente?")) {
          remove(id);
        }
    }

    // Busca dos dados do produto se houver ID na URL
    const { data } = useQuery({
      queryKey: ["produto", id],
      queryFn: () => getProducts(id),
      enabled: !!id
    });

    useEffect(() => {
      if (data) {
        setValue("name", data.name);
        setValue("productType", data.productType.join(", "));
        setValue("price", data.price);
      }
    }, [data, setValue]);

 return (
   <div>
     <Link to="/" className="link-voltar">← Voltar para a listagem</Link>
     <h1>{id ? "Editar Produto" : "Novo Produto"}</h1>
     <p className="subtitulo">Preencha as especificações comerciais do item</p>

     <div className="card-container">
       <form onSubmit={handleSubmit(onSubmit)}>
         
         <div className="form-grupo">
           <label>Nome do Produto</label>
           <input 
             placeholder="Ex: Maçã Fuji" 
             {...register("name")} 
           />
         </div>

         <div className="form-grupo">
           <label>Categorias (separadas por vírgula)</label>
           <input 
             placeholder="Ex: Frutas, Comida, Saudável" 
             {...register("productType")} 
           />
         </div>
          
         <div className="form-grupo">
           <label>Preço Unitário (R$)</label>
           <input 
             type="number" 
             step="0.01" 
             placeholder="0.00" 
             {...register("price", { valueAsNumber: true })} 
           />
         </div>
          
         <div className="flex-botoes">
           <button type="submit" className="btn btn-primary">
             {id ? "💾 Salvar Alterações" : "✨ Cadastrar Produto"}
           </button>

           {id && (
             <button 
               type="button" 
               onClick={handleDelete}
               disabled={isDeleting}
               className="btn btn-delete"
             >
               {isDeleting ? "Excluindo..." : "🗑️ Excluir Produto"}
             </button>
           )}
         </div>

       </form>
     </div>
   </div>
 );
}