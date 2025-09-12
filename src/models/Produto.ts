import type { Categoria } from "./Categoria";

export interface Produto {
    id: number;
    nome: string;
    categoria?: string | Categoria;
    preco: number;
    validade: string;
    saudavel: boolean;
    disponibilidade: boolean;
    fotoUrl?: string;
    
}
