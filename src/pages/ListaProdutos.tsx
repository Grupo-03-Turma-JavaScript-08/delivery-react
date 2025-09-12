import { useEffect, useState } from "react";
import { buscarProdutos } from "../services/Services.ts";
import type { Produto } from "../models/Produto.ts";
import CardProduto from "../components/produto/cardproduto/CardProduto";

function ListaProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);

    async function carregarProdutos() {
        try {
            const lista = await buscarProdutos();
            setProdutos(lista.map((p) => ({
                ...p,
                id: Number(p.id),
                preco: Number(p.preco),
            })));
        } catch (erro) {
            console.error("Erro ao carregar produtos:", erro);
        }
    }

    useEffect(() => {
        carregarProdutos();
    }, []);

    return (
        <div className="w-full justify-center" style={{ paddingLeft: "85px" }}>
            <CardProduto
                produtos={produtos}
                recarregar={carregarProdutos} // ✅ passa função para os modais chamarem
            />
        </div>
    );
}

export default ListaProdutos;
