import type { Adicional, ProdutoPublico } from '../catalogo/modelos';
import type { ItemCarrinho, SelecaoAdicional } from './modelos';

function centavos(preco: string): bigint {
  const [inteiro, fracao = ''] = preco.split('.');
  return BigInt(inteiro + fracao.padEnd(2, '0'));
}

function totalAdicionais(selecoes: SelecaoAdicional[], disponiveis: Adicional[]): bigint | null {
  let total = 0n;
  for (const selecao of selecoes) {
    const adicional = disponiveis.find((item) => item.id === selecao.adicionalId);
    if (!adicional) return null;
    total += centavos(adicional.preco) * BigInt(selecao.quantidade);
  }
  return total;
}

export function estimarValorItens(
  itens: readonly ItemCarrinho[],
  produtos: ReadonlyMap<string, ProdutoPublico>,
): string | null {
  let total = 0n;
  for (const { linha } of itens) {
    const produto = produtos.get(linha.produtoId);
    if (!produto) return null;
    const extras = totalAdicionais(linha.adicionais, produto.adicionais);
    if (extras === null) return null;
    let unitario = centavos(produto.preco) + extras;
    for (const escolha of linha.escolhas) {
      const grupo = produto.grupos.find((item) => item.id === escolha.grupoId);
      const opcao = grupo?.opcoes.find((item) => item.id === escolha.opcaoId);
      if (!opcao) return null;
      const extrasDaEscolha = totalAdicionais(escolha.adicionais, opcao.adicionais);
      if (extrasDaEscolha === null) return null;
      unitario += (centavos(opcao.acrescimo) + extrasDaEscolha) * BigInt(escolha.quantidade);
    }
    total += unitario * BigInt(linha.quantidade);
  }
  return `${total / 100n}.${String(total % 100n).padStart(2, '0')}`;
}
