import type {Produto} from "./Produto.ts";

export interface Categoria {
    id?: number;
    descricao: string;
    produto?: Produto []
    imagem?: string;
}