import { expect, test } from '@playwright/test';
import type { CatalogoPublico } from '../src/app/catalogo/modelos';

test('Cabeçalho, categorias e carrinho acompanham a rolagem do cardápio', async ({
  page,
  browserName,
}) => {
  const nome = 'Cantina das Palmeiras e Cozinha Artesanal da Serra';
  const categoria = { id: 'pratos', nome: 'Pratos', ativa: true, versao: 1 };
  const catalogo: CatalogoPublico = {
    categorias: [categoria],
    itens: Array.from({ length: 30 }, (_, i) => ({
      id: String(i + 1),
      nome: 'Prato da casa ' + (i + 1),
      categoriaId: categoria.id,
      descricao: 'Prato individual.',
      preco: '18.00',
      disponivel: true,
      sugerido: false,
      tipo: 'SIMPLES',
      versao: 1,
      midiaId: null,
      adicionais: [],
      grupos: [],
    })),
    consultadoEm: new Date().toISOString(),
    revisao: '1',
    aberto: true,
    temMais: false,
  };
  await page.route('**/api/v1/restaurante', (route) => route.fulfill({ json: { nome } }));
  await page.route('**/api/v1/unidades', (route) =>
    route.fulfill({ json: [{ id: 'centro', nome: 'Centro', fuso: 'America/Sao_Paulo' }] }),
  );
  await page.route('**/api/v1/catalogo?**', (route) => route.fulfill({ json: catalogo }));

  await page.goto('/cardapio');
  const cabecalho = page.getByRole('banner');
  const faixa = page.locator('.rail');
  const todos = faixa.getByRole('button', { name: 'Todos', exact: true });
  const carrinho = cabecalho.getByRole('link', { name: 'Abrir carrinho' });
  const previa = page.getByRole('complementary', { name: 'Resumo do carrinho' });
  await expect(cabecalho.getByRole('link', { name: 'Ir ao cardápio' })).toHaveText(nome);
  await expect(page.getByRole('article')).toHaveCount(catalogo.itens.length);
  const inicio = await faixa.evaluate((el) => window.scrollY + el.getBoundingClientRect().top);
  const alturaInicial = (await cabecalho.boundingBox())!.height;

  async function verificarRolagem(deslocamento: number) {
    const destino = Math.round(inicio + deslocamento);
    await page.evaluate((y) => window.scrollTo(0, y), destino);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(destino, 0);
    await expect(page.locator('.bistro-hero')).not.toBeInViewport();
    const topo = (await cabecalho.boundingBox())!;
    const categorias = (await faixa.boundingBox())!;
    expect(Math.abs(topo.y)).toBeLessThanOrEqual(1);
    expect(Math.abs(categorias.y - topo.y - topo.height)).toBeLessThanOrEqual(1);
    await expect(carrinho).toBeInViewport({ ratio: 1 });
    await todos.click({ trial: true });
    if (page.viewportSize()!.width >= 1080) {
      expect((await previa.boundingBox())!.y).toBeGreaterThanOrEqual(
        categorias.y + categorias.height - 1,
      );
      await expect(previa).toBeInViewport();
    }
  }

  await verificarRolagem(100);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  await expect
    .poll(async () => (await cabecalho.boundingBox())!.height)
    .toBeGreaterThan(alturaInicial);
  await verificarRolagem(500);

  const pratos = faixa.getByRole('button', { name: 'Pratos', exact: true });
  await pratos.click();
  await expect(pratos).toHaveAttribute('aria-pressed', 'true');
  const anterior =
    page.viewportSize()!.width <= 800
      ? cabecalho.getByRole('button', { name: /Ativar tema/ })
      : cabecalho.getByRole('link', { name: 'Entrar', exact: true });
  await anterior.focus();
  const proxima = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.keyboard.press(proxima);
  await expect(carrinho).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/carrinho$/);
  await expect(cabecalho).not.toHaveCSS('position', 'sticky');
});
