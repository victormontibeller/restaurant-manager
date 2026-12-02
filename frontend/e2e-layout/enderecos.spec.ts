import { expect, Page, test } from '@playwright/test';
import { abrirCarrinhoPelaVitrine } from '../e2e/cardapio';
import type { ProdutoPublico } from '../src/app/catalogo/modelos';
import type { LinhaCarrinho } from '../src/app/carrinho/modelos';

const perfil = {
  nome: 'Cliente de teste',
  telefone: '11900000000',
  perfil: 'CLIENTE',
  email: 'cliente@example.invalid',
  emailVerificado: true,
  criadoEm: '2026-01-01T12:00:00Z',
  versao: 1,
  unidades: [],
};
const endereco = {
  destinatario: perfil.nome,
  contato: perfil.telefone,
  logradouro: 'Rua de teste',
  numero: '18',
  complemento: 'Fundos',
  bairro: 'Centro',
  cidade: 'Cidade de teste',
  uf: 'SP',
  cep: '01001000',
};

test.beforeEach(async ({ page }) => {
  const respostas: Record<string, object> = {
    '/api/v1/auth/csrf': { token: 'teste', headerName: 'X-CSRF-TOKEN' },
    '/api/v1/auth/refresh': { accessToken: 'simulado', expiresIn: 900 },
    '/api/v1/auth/me': { usuarioId: 'cliente', perfil: 'CLIENTE', emailVerificado: true },
    '/api/v1/me/perfil': perfil,
    '/api/v1/restaurante': { nome: 'Restaurante de teste' },
    '/api/v1/clientes/me/favoritos': { produtoIds: [] },
  };
  await page.route('**/api/**', (route) => {
    const dados = respostas[new URL(route.request().url()).pathname];
    return dados ? route.fulfill({ json: dados }) : route.fulfill({ status: 404 });
  });
});

async function iniciarDelivery(page: Page) {
  const produto: ProdutoPublico = {
    id: 'prato',
    nome: 'Prato do dia',
    categoriaId: 'pratos',
    descricao: 'Refeição individual.',
    tipo: 'SIMPLES',
    preco: '18.00',
    disponivel: true,
    sugerido: false,
    midiaId: null,
    adicionais: [],
    grupos: [],
    versao: 1,
  };
  await page.route('**/api/v1/unidades', (route) =>
    route.fulfill({ json: [{ id: 'centro', nome: 'Centro', fuso: 'America/Sao_Paulo' }] }),
  );
  await page.route('**/api/v1/catalogo?**', (route) =>
    route.fulfill({
      json: {
        categorias: [{ id: 'pratos', nome: 'Pratos', ativa: true, versao: 1 }],
        itens: [produto],
        aberto: true,
        consultadoEm: new Date().toISOString(),
        revisao: '1',
        temMais: false,
      },
    }),
  );
  await page.route('**/api/v1/catalogo/prato?**', (route) => route.fulfill({ json: produto }));
  await page.route('**/api/v1/carrinho/calcular', (route) => {
    const { linhas } = route.request().postDataJSON() as { linhas: LinhaCarrinho[] };
    return route.fulfill({
      json: {
        unidadeId: 'centro',
        canal: 'DELIVERY',
        moeda: 'BRL',
        revisao: '1',
        requerConfirmacao: false,
        subtotal: produto.preco,
        total: produto.preco,
        linhas: linhas.map((linha) => ({
          ...linha,
          nome: produto.nome,
          tipo: produto.tipo,
          precoBase: produto.preco,
          precoUnitario: produto.preco,
          subtotal: produto.preco,
        })),
      },
    });
  });
  await page.goto('/cardapio');
  await page.getByRole('button', { name: 'Ver opções de Prato do dia' }).click();
  await page.getByRole('button', { name: 'Adicionar ao carrinho' }).click();
  await abrirCarrinhoPelaVitrine(page);
  await page.getByRole('button', { name: 'Confirmar composição e valores' }).click();
}

test('Corrige o CEP do endereço avulso após a recusa e exige nova cotação após editar', async ({
  page,
}) => {
  await page.route('**/api/v1/clientes/me/enderecos?**', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/v1/delivery/orcamento', (route) =>
    route.request().postDataJSON().cep === endereco.cep
      ? route.fulfill({
          json: {
            regiaoId: 'centro',
            regiao: 'Centro',
            taxa: '5.00',
            minimo: '0.00',
            total: '23.00',
            revisao: '1',
          },
        })
      : route.fulfill({ status: 422, json: { mensagem: 'CEP fora da região de entrega.' } }),
  );
  await iniciarDelivery(page);
  const entrega = page.getByRole('region', { name: 'Endereço de entrega' });
  const cotar = entrega.getByRole('button', { name: 'Calcular e confirmar entrega' });
  const editar = entrega.getByRole('button', { name: 'Editar endereço deste pedido' });
  const enviar = page.getByRole('button', { name: 'Enviar pedido para aceite' });
  const dialogo = page.getByRole('dialog');
  const aplicar = dialogo.getByRole('button', { name: 'Usar só neste pedido' });
  await entrega.getByRole('button', { name: 'Novo endereço' }).click();
  for (const [rotulo, valor] of Object.entries({
    'Rua ou avenida': endereco.logradouro,
    Número: endereco.numero,
    Complemento: endereco.complemento,
    Bairro: endereco.bairro,
    Cidade: endereco.cidade,
    UF: endereco.uf,
    CEP: '99999999',
  }))
    await dialogo.getByLabel(rotulo, { exact: true }).fill(valor);
  await aplicar.click();
  await cotar.click();
  await expect(entrega.getByRole('alert')).toHaveText('CEP fora da região de entrega.');
  await expect(enviar).toBeDisabled();

  await editar.click();
  await expect(dialogo.getByLabel('Rua ou avenida')).toHaveValue(endereco.logradouro);
  await expect(dialogo.getByLabel('Complemento')).toHaveValue(endereco.complemento);
  await expect(dialogo.getByLabel('Nome de quem recebe')).toHaveValue(perfil.nome);
  await expect(dialogo.getByLabel('Telefone para contato')).toHaveValue(perfil.telefone);
  await expect(dialogo.getByLabel('CEP')).toHaveValue('99999999');
  await dialogo.getByLabel('CEP').fill(endereco.cep);
  await aplicar.click();
  await cotar.click();
  await expect(enviar).toBeEnabled();
  await editar.click();
  await dialogo.getByLabel('Número', { exact: true }).fill('19');
  await dialogo.getByRole('button', { name: 'Cancelar' }).click();
  await expect(enviar).toBeEnabled();
  await editar.click();
  await expect(dialogo.getByLabel('Número', { exact: true })).toHaveValue(endereco.numero);
  await dialogo.getByLabel('Número', { exact: true }).fill('20');
  await aplicar.click();
  await expect(enviar).toBeDisabled();
  await cotar.click();
  await expect(enviar).toBeEnabled();
});

test('Bloqueia a remoção dos endereços da página anterior durante a consulta', async ({ page }) => {
  const registros = Array.from({ length: 51 }, (_, i) => ({
    id: String(i + 1),
    descricao: 'Local ' + (i + 1),
    endereco,
    ativo: true,
    versao: 1,
  }));
  let liberar!: () => void;
  const pendente = new Promise<void>((resolve) => (liberar = resolve));
  await page.route('**/api/v1/clientes/me/enderecos?**', async (route) => {
    if (new URL(route.request().url()).searchParams.get('pagina') === '1') {
      await pendente;
      await route.fulfill({ json: registros.slice(50) });
    } else await route.fulfill({ json: registros.slice(0, 50) });
  });
  await page.goto('/conta');
  const conta = page.getByRole('region', { name: 'Meus endereços', exact: true });
  const remover = conta.getByRole('button', { name: 'Remover Local 1', exact: true });
  await expect(remover).toBeEnabled();
  const consulta = page.waitForRequest('**/api/v1/clientes/me/enderecos?pagina=1');
  await conta.getByRole('button', { name: 'Próximos endereços' }).click();
  await consulta;
  try {
    await expect(remover).toBeDisabled();
  } finally {
    liberar();
  }
  await expect(conta.getByRole('button', { name: 'Remover Local 51', exact: true })).toBeEnabled();
  await expect(remover).toBeHidden();
});
