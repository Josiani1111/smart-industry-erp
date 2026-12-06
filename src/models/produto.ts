export interface Produto {
    id: number;
    codigo: string;
    descricao: string;
    categoria: string;
    unidadeMedida: string;
    custoUnitario: number;
    precoVenda: number;
    estoqueMinimo: number;
    estoqueMaximo: number;
    estoqueSeguranca: number;
    quantidadeMinimaCompra: number;
    multiploCompra: number;
    prazoReposicao: number;
    ativo: boolean;
}