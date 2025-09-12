import axios from "axios";
import type { Produto } from "../models/Produto";
import type {Categoria} from "../models/Categoria.ts";

const api = axios.create({
    baseURL: "http://localhost:4000",
});

export const buscarProdutos = async (): Promise<Produto[]> => {
    const resposta = await api.get<Produto[]>("/produtos");
    return resposta.data;
};

export const buscarProdutosSaudaveis = async (): Promise<Produto[]> => {
    const resposta = await api.get<Produto[]>("/produtos/saudaveis");
    return resposta.data;
};

export const buscarProdutoPorId = async (id: number): Promise<Produto> => {
    const resposta = await api.get<Produto>(`/produtos/${id}`);
    return resposta.data;
};

export const criarProduto = async (produto: Omit<Produto, "id">): Promise<Produto> => {
    const resposta = await api.post<Produto>("/produtos", produto);
    return resposta.data;
};

export const atualizarProduto = async (produto: Produto): Promise<Produto> => {
    const resposta = await api.put<Produto>("/produtos", produto);
    return resposta.data;
};

export const deletarProduto = async (id: number): Promise<void> => {
    await api.delete(`/produtos/${id}`);
};

export const buscarCategorias = async (): Promise<Categoria[]> => {
    const resposta = await api.get<Categoria[]>("/categorias");
    return resposta.data;
};

export const buscarCategoriaDescricao = async (descricao: string): Promise<Categoria[]> => {
    const resposta = await api.get<Categoria[]>(`/categorias/${descricao}`);
    return resposta.data;
};

export const buscarCategoriaId = async (id: number): Promise<Categoria> => {
    const resposta = await api.get<Categoria>(`/categorias/${id}`);
    return resposta.data;
};

export const criarCategoria = async (categoria: Omit<Categoria, "id">): Promise<Categoria> => {
    const resposta = await api.post<Categoria>("/categorias", categoria);
    return resposta.data;
};

export const atualizarCategoria = async (categoria: Categoria): Promise<Categoria> => {
    const resposta = await api.put<Categoria>("/categorias", categoria);
    return resposta.data;
};

export const deletarCategoria = async (id: number): Promise<void> => {
    await api.delete(`/categorias/${id}`);
};

