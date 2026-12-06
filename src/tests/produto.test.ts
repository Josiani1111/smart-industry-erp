import { test } from "node:test";
import assert from "node:assert/strict";
import type { Produto } from "../models/produto";
import { validarProduto } from "../services/produtoService";

const produto: Produto = {
    id: 1,
    codigo: "COU001",
    descricao: "Couro sintético",
    categoria: "Matéria-prima",
    unidadeMedida: "MT",
    custoUnitario: 30,
    precoVenda: 45,
    estoqueMinimo: 100,
    estoqueMaximo: 1000,
    estoqueSeguranca: 50,
    quantidadeMinimaCompra: 300,
    multiploCompra: 100,
    prazoReposicao: 15,
    ativo: true
};

test("Aceitar produto válido", () => {
    assert.doesNotThrow(() => {
        validarProduto(produto);
    });
});

test("Bloquear produto sem código", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            codigo: ""
        });
    }, /Código do produto obrigatório/);
});

test("Bloquear custo negativo", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            custoUnitario: -10
        });
    }, /Custo unitário inválido/);
});

test("Bloquear produto sem descrição", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            descricao: ""
        });
    }, /Descrição do produto obrigatória/);
});

test("Bloquear preço de venda negativo", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            precoVenda: -20
        });
    }, /Preço de venda inválido/);
});

test("Bloquear estoque mínimo negativo", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            estoqueMinimo: -100
        });
    }, /Estoque mínimo inválido/);
});
test("Bloquear estoque máximo inferior ao mínimo", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            estoqueMinimo: 500,
            estoqueMaximo: 200
        });
    }, /Estoque máximo inferior ao mínimo/);
});

test("Bloquear estoque de segurança negativo", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            estoqueSeguranca: -50
        });
    }, /Estoque de segurança inválido/);
});

test("Bloquear quantidade mínima de compra negativa", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            quantidadeMinimaCompra: -100
        });
    }, /Quantidade mínima de compra inválida/);
});
test("Bloquear múltiplo de compra inválido", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            multiploCompra: 0
        });
    }, /Múltiplo de compra inválido/);
});
test("Bloquear prazo de reposição negativo", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            prazoReposicao: -15
        });
    }, /Prazo de reposição inválido/);
});
test("Bloquear custo NaN", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            custoUnitario: NaN
        });
    }, /Custo unitário inválido/);
});

test("Bloquear custo infinito", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            custoUnitario: Infinity
        });
    }, /Custo unitário inválido/);
});

test("Bloquear preço de venda NaN", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            precoVenda: NaN
        });
    }, /Preço de venda inválido/);
});

test("Bloquear preço de venda infinito", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            precoVenda: Infinity
        });
    }, /Preço de venda inválido/);
});
test("Bloquear estoque mínimo NaN", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            estoqueMinimo: NaN
        });
    }, /Estoque mínimo inválido/);
});

test("Bloquear estoque mínimo infinito", () => {
    assert.throws(() => {
        validarProduto({
            ...produto,
            estoqueMinimo: Infinity
        });
    }, /Estoque mínimo inválido/);
});