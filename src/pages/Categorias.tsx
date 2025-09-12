import { useEffect, useState } from "react";
import CardCategoria from "../components/categoria/cardcategoria/CardCategoria";
import { buscarCategorias } from "../services/Services.ts"; // ✅ precisa criar no service
import type { Categoria } from "../models/Categoria.ts";

function ListaCategoria() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    async function carregarCategorias() {
        try {
            const lista = await buscarCategorias();
            setCategorias(lista.map((c) => ({ ...c, id: Number(c.id) })));
        } catch (erro) {
            console.error("Erro ao carregar categorias:", erro);
        }
    }

    useEffect(() => {
        carregarCategorias();
    }, []);

    return (
        <div className="ml-32 flex justify-center items-center mt-10">
            <CardCategoria categorias={categorias} recarregar={carregarCategorias} />
        </div>
    );
}

export default ListaCategoria;
