import type { Produto } from "../models/produto";

export function validarProduto(produto: Produto): void {

    if (produto.codigo.trim() === "") {
        throw new Error("Código do produto obrigatório.");
    }

    if (produto.descricao.trim() === "") {
        throw new Error("Descrição do produto obrigatória.");
    }

    if (
    !Number.isFinite(produto.custoUnitario) ||
    produto.custoUnitario < 0
) {
    throw new Error("Custo unitário inválido.");
}
    if (
    !Number.isFinite(produto.precoVenda) ||
    produto.precoVenda < 0
) {
    throw new Error("Preço de venda inválido.");
}

    if (
    !Number.isFinite(produto.estoqueMinimo) ||
    produto.estoqueMinimo < 0
) {
    throw new Error("Estoque mínimo inválido.");
}

    if (produto.estoqueMaximo < produto.estoqueMinimo) {
        throw new Error("Estoque máximo inferior ao mínimo.");
    }

    if (produto.estoqueSeguranca < 0) {
        throw new Error("Estoque de segurança inválido.");
    }

    if (produto.quantidadeMinimaCompra < 0) {
        throw new Error("Quantidade mínima de compra inválida.");
    }

    if (produto.multiploCompra <= 0) {
        throw new Error("Múltiplo de compra inválido.");
    }

    if (produto.prazoReposicao < 0) {
        throw new Error("Prazo de reposição inválido.");
    }
}