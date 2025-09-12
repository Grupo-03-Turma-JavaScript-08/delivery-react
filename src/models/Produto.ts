export interface Produto {
    id: number;
    nome: string;
    categoria: string;
    preco: number;
    validade: string;
    saudavel: boolean;
    disponibilidade: boolean;
    fotoUrl?: string;
}
