import { expect, test } from '@playwright/test';
import type { GrupoPublico, ProdutoPublico } from '../src/app/catalogo/modelos';
import type { LinhaCarrinho, ResumoCarrinho } from '../src/app/carrinho/modelos';

test('O carrinho mantém o adicional na escolha e usa o nome e os valores recalculados', async ({
  page,
}) => {
  const queijo = { id: 'queijo', nome: 'Queijo', preco: '3.00', maximo: 2, ativo: true };
  const grupo: GrupoPublico = {
    id: 'pratos',
    nome: 'Pratos',
    minimo: 1,
    maximo: 3,
    opcoes: ['Hambúrguer', 'Batata'].map((nome, i) => ({
      nome,
      id: 'opcao-' + i,
      produtoId: 'prato-' + i,
      acrescimo: i === 0 ? '5.00' : '0.00',
      limite: 2,
      disponivel: true,
      adicionaisPermitidos: [queijo.id],
      adicionais: [queijo],
    })),
  };
  const combo: ProdutoPublico = {
    id: 'combo',
    nome: 'Combo da casa',
    descricao: 'Monte seu combo',
    tipo: 'COMBO',
    categoriaId: 'combos',
    preco: '30.00',
    midiaId: null,
    versao: 1,
    sugerido: false,
    disponivel: true,
    grupos: [grupo],
    adicionais: [],
  };
  await page.route('**/api/v1/unidades', (route) =>
    route.fulfill({ json: [{ id: 'centro', nome: 'Centro', fuso: 'America/Sao_Paulo' }] }),
  );
  await page.route('**/api/v1/catalogo?**', (route) =>
    route.fulfill({
      json: {
        itens: [combo],
        categorias: [{ id: combo.categoriaId, nome: 'Combos', ativa: true, versao: 1 }],
        aberto: true,
        consultadoEm: new Date().toISOString(),
        revisao: '1',
        temMais: false,
      },
    }),
  );
  await page.route('**/api/v1/catalogo/combo?**', (route) => route.fulfill({ json: combo }));
  const nomeAtual = 'Combo da serra';
  await page.route('**/api/v1/carrinho/calcular', (route) => {
    const [linha]: LinhaCarrinho[] = route.request().postDataJSON().linhas;
    const resumo: ResumoCarrinho = {
      unidadeId: 'centro',
      canal: 'DELIVERY',
      moeda: 'BRL',
      revisao: '2',
      requerConfirmacao: true,
      subtotal: '116.00',
      total: '116.00',
      linhas: [
        {
          ...linha,
          tipo: 'COMBO',
          nome: nomeAtual,
          precoBase: '30.00',
          precoUnitario: '58.00',
          subtotal: '116.00',
          adicionais: [],
          escolhas: linha.escolhas.map((escolha) => {
            const opcao = grupo.opcoes.find((item) => item.id === escolha.opcaoId)!;
            return {
              ...escolha,
              grupo: grupo.nome,
              nome: opcao.nome,
              produtoId: opcao.produtoId,
              acrescimo: opcao.nome === 'Hambúrguer' ? '6.00' : '0.00',
              total: opcao.nome === 'Hambúrguer' ? '28.00' : '0.00',
              adicionais: escolha.adicionais.map((adicional) => ({
                ...adicional,
                nome: 'Queijo curado',
                precoUnitario: '4.00',
                total: '8.00',
              })),
            };
          }),
        },
      ],
    };
    return route.fulfill({ json: resumo });
  });

  await page.goto('/cardapio');
  await page.getByRole('button', { name: 'Ver opções de ' + combo.nome, exact: true }).click();
  const dialogo = page.getByRole('dialog', { name: 'Configurar produto' });
  await dialogo.getByLabel('Quantidade do produto', { exact: true }).fill('2');
  const adicionarEscolha = dialogo.getByRole('button', { name: 'Adicionar escolha de Pratos' });
  await adicionarEscolha.click();
  await dialogo.getByLabel('Opção da escolha').selectOption(grupo.opcoes[0].id);
  await dialogo.getByLabel('Quantidade desta escolha').fill('2');
  await dialogo.getByLabel(/Queijo ·/).fill('2');
  await adicionarEscolha.click();
  await dialogo.getByLabel('Opção da escolha').nth(1).selectOption(grupo.opcoes[1].id);
  await dialogo.getByRole('button', { name: 'Adicionar ao carrinho', exact: true }).click();
  const revisar = page.getByRole('link', { name: /^Revisar meu pedido/ });
  await expect(revisar).toContainText('104,00');
  await revisar.click();

  const item = page.getByRole('article', { name: 'Item 1: ' + nomeAtual, exact: true });
  await expect(item.getByRole('heading', { name: nomeAtual, exact: true })).toBeVisible();
  await expect(
    item.getByRole('spinbutton', { name: 'Quantidade de ' + nomeAtual + ' (item 1)' }),
  ).toHaveValue('2');
  const escolhas = item.getByRole('list', { name: 'Composição por unidade' });
  const hamburguer = escolhas.getByRole('listitem').filter({ hasText: '2 × Hambúrguer' });
  await expect(hamburguer).toContainText('6,00 de acréscimo por escolha');
  await expect(hamburguer.getByRole('listitem')).toHaveText(
    '2 × Queijo curado por escolha · R$ 4,00 cada',
  );
  const batata = escolhas.getByRole('listitem').filter({ hasText: '1 × Batata' });
  await expect(batata).toBeVisible();
  await expect(batata.getByRole('listitem')).toHaveCount(0);
  await expect(item).toContainText('116,00');
  await expect(page.getByRole('button', { name: 'Confirmar composição e valores' })).toBeVisible();
});
