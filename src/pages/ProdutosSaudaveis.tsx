import { useEffect, useState } from "react";
import CardProdutoSaudavel from "../components/saudavel/cardprodutosaudavel/CardProdutoSaudavel";
import { buscarProdutosSaudaveis } from "../services/Services.ts";
import type { Produto } from "../models/Produto.ts";

function ProdutosSaudaveis() {
    const [produtos, setProdutos] = useState<Produto[]>([]);

    async function carregarProdutos() {
        try {
            const lista = await buscarProdutosSaudaveis();
            setProdutos(
                lista.map((p) => ({
                    ...p,
                    id: Number(p.id),
                    preco: Number(p.preco), // garante que é number
                }))
            );
        } catch (erro) {
            console.error("Erro ao carregar produtos saudáveis:", erro);
        }
    }

    useEffect(() => {
        carregarProdutos();
    }, []);

    return (
        <div className="w-full justify-center" style={{ paddingLeft: "85px" }}>
            <CardProdutoSaudavel produtos={produtos} recarregar={carregarProdutos} />
        </div>
    );
}

export default ProdutosSaudaveis;
