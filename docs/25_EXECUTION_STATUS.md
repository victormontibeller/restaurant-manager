# Checkpoint de execução

## Revisão do carrinho e dos endereços do PR #25 — 2026-12-01

Na branch `codex/sprint-10-carrinho-cliente`, os cinco achados do
[PR #25](https://github.com/victormontibeller/restaurant-manager/pull/25) receberam
correções. O carrinho usa o nome recalculado e agrupa os adicionais por escolha
do combo. A estimativa conta as repetições de cada escolha. O cliente pode corrigir
um endereço avulso e cotar novamente. A remoção aguarda a consulta da lista.

Tipos, formatação, lógica, templates e build passaram. As duas regressões de
endereço foram reproduzidas na versão anterior. A primeira rodada do candidato
revelou que cancelar e reabrir rapidamente no tablet podia mostrar um número
descartado. Após corrigir a reabertura, a suíte de layout passou nos 20 pares de
cenário e navegador, com APIs simuladas, e o caso do tablet passou em cinco
repetições consecutivas.

No Chromium desktop, S03-UI07 passou com a API real e PostgreSQL 18 exclusivo.
Com 52 endereços existentes, o teste identificou o novo pelo ID do PUT na posição
52 de 53 e concluiu a jornada de cotação, envio e recusa pelo atendimento.
A [demo do Mac](https://demo.localhost:8095/carrinho) confirmou o commit
`c7d0fa8` às 23h52. A página do carrinho e a PWA `3ca0e1a0576b56f9a336`
servidas em HTTPS coincidiram com o pacote testado.
A matriz completa do release integrado em homologação segue pendente.

## Cabeçalho fixo no cardápio — 2026-12-01

O cabeçalho permanece no topo enquanto o banner acompanha a rolagem. As
categorias ficam logo abaixo do cabeçalho e a prévia do carrinho, no desktop,
fica abaixo das categorias. [Diretrizes do cardápio](09_UI_GUIDELINES.md#cardápio-do-cliente).

Na branch `codex/sprint-10-carrinho-cliente`, o build da PWA, a checagem de
tipos, a formatação e os testes de lógica e de templates passaram. A suíte Playwright de layout
passou nos cinco projetos com catálogo simulado, nome longo e fonte ampliada
a 200%. Cobriu duas posições de rolagem, a seleção de categoria e a abertura
do carrinho pelo teclado.

A [demo do Mac](https://demo.localhost:8095/cardapio) confirmou o commit
`4c48c3e` às 23h17, com PWA `687a611d3108b66c6dd3`. Na versão publicada,
o Chromium confirmou o alinhamento em dois pontos da lista, o retorno ao
banner e a abertura do carrinho em 360, 768 e 1280 px com o catálogo da demo.
A matriz completa do release integrado em homologação segue pendente.

## Finalização do pedido no visual do cliente — 2026-11-24

**Enviar pedido** usa o padrão visual do cardápio em entrega, pagamento,
observação e ação principal. As opções de pagamento ficam visíveis, e o
rodapé mostra o total com a taxa confirmada e orienta o próximo passo.
[Diretrizes da interface](09_UI_GUIDELINES.md#carrinho-e-finalização).

Tipos, formatação, lógica e build do frontend passaram. O Chromium conferiu
quatro combinações de entrega ou retirada, tema claro ou escuro e larguras
de 360, 768 e 1280 px no pacote publicado. Passaram a navegação por teclado,
a confirmação do total, o envio simulado em ambas as formas de pagamento e
a consulta de um envio incerto. O ensaio simulou a cotação, o envio e a
recuperação. A matriz completa de homologação permanece pendente.

A [demo do Mac](https://demo.localhost:8095/cardapio) confirmou o commit
`24a105a` às 17h37, com PWA `f35f2ae56efd0d6e30e1`.

## Lista única no carrinho e cadastro de endereço em diálogo — 2026-11-24

O carrinho do cliente concentra composição, subtotais e confirmação de
valores em uma lista de itens. Na entrega, o seletor usa os endereços salvos e
**Novo endereço** abre um diálogo para cadastrar ou usar o endereço só no
pedido. Trocar o endereço invalida a cotação anterior. [Diretrizes da interface](09_UI_GUIDELINES.md#carrinho-e-finalização).

Tipos, formatação, lógica e build do frontend passaram. Uma reexecução no
Chromium com o pacote publicado em 360, 768 e 1280 px confirmou lista única,
seleção, cancelamento pelo teclado, foco, cadastro, uso avulso, tratamento de
falha de salvamento e acesso aos endereços pelo perfil. A cotação e o
salvamento foram simulados no navegador e o envio de pedidos foi bloqueado.

A [demo do Mac](https://demo.localhost:8095/cardapio) confirmou o commit
`1352bed` às 17h14, com PWA `0aaefdd6434047cd5799`. As 375 classes Java e as
37 migrações coincidem com a release anterior. As abas com a versão antiga
podem aplicar a atualização da PWA quando terminarem o carrinho em andamento.
A matriz completa de homologação permanece pendente.

## Revisão do carrinho e endereços do cliente — 2026-11-24

No checkout local, **Revisar meu pedido** abre a página **Meu carrinho**,
com cálculo dos itens e acesso aos endereços salvos. O checkout preenche o
endereço quando há um único cadastro e aproveita o nome e o telefone do
perfil quando faltam no endereço. **Gerenciar endereços** leva à seção de
endereços em **Minha conta**. [Diretrizes da interface](09_UI_GUIDELINES.md#carrinho-e-finalização).

Tipos, formatação, lógica, build e a suíte de templates do frontend passaram.
O Chromium conferiu a navegação e o perfil em 360, 768 e 1280 px com login na
API da demo e endereços fictícios no navegador. O carrinho foi preservado no
retorno do login do visitante. A revisão do pedido assistido e a conta da
equipe passaram na reexecução. A cotação aprovada foi simulada e uma rejeição
da API da demo manteve o envio desabilitado.

O publicador confirmou o commit `7cfdd87` na
[demo do Mac](https://demo.localhost:8095/cardapio) às 16h57, com PWA
`da0193dfe784e6910ef8`. As 375 classes Java e as 37 migrações coincidem com
a release anterior. Em uma aba nova no Chrome, **Revisar meu pedido** abriu
`/carrinho` com o produto, o resumo e os campos do endereço salvo preenchidos.
O atalho **Gerenciar endereços** levou à lista no perfil e voltar ao carrinho
manteve o produto. A aba original foi preservada com os itens em memória.
A matriz completa de homologação permanece pendente.

## Editorial Bistrô — integração em main, 2026-11-24

A [PR #23](https://github.com/victormontibeller/restaurant-manager/pull/23)
integrou o visual da PR #22 à `main` no merge `421a156`. A `main` local
foi sincronizada com `origin/main`. A aplicação integrada corresponde ao
head revisado `18c3435`, com [CI aprovado](https://github.com/victormontibeller/restaurant-manager/actions/runs/45269604001)
e 496 testes Java aprovados em PostgreSQL.

O commit
`4725422` foi confirmado na [demo local](https://demo.localhost:8095/cardapio)
às 18h25, com PWA `f59f127e311dfea694fc`. O JAR servido coincide com o
candidato testado e traz 375 classes Java e 37 migrações SQL idênticas às
da release anterior. A versão `d7df6d9` segue disponível para retorno.

A revisão cobriu 34 telas e estados de Cliente, Gestão, Cozinha e Plataforma
em 612 combinações de largura, tema e navegador. Capturas com dados e testes
de navegação confirmaram carrinho, checkout, pedido assistido, mesa, preparo
parcial, despacho, revogação de acesso, relatórios, pendências, ofertas por
unidade, provisionamento e PWA.

O [relatório da integração](evidencias/editorial-bistro-2026-11-23.md)
registra capturas, resultados, reexecuções e os limites da verificação. A
homologação completa no Hermes, em dispositivos físicos e com provedor real
segue pendente.

A revisão de 24/11 reconciliou [os 25 itens de backend](evidencias/frontend/RELATORIO-PENDENCIAS-BACKEND.md)
com a `main` em `4c15787`. O plano propõe começar por conta, sessões e
endereços. CPF, autoexclusão e cobrança antes do preparo na retirada dependem
de decisão de produto.

## Faixa inferior da Gestão — 2026-11-18

A [demo local](https://demo.localhost:8095/gestao/pedidos) confirmou o commit `f82f286` às 19h24, com PWA `b593797947695774682f` e JAR `237f08d0d4f1ab8c993ccb3bb8baea2e677ff8c9714934db36578dedaa7843a1`. Gestão, Cozinha e Minha conta da equipe ganharam o espaço antes reservado pelo diagnóstico permanente. A faixa inferior aparece quando a PWA tem aviso ou ação disponível. O diagnóstico manual da equipe fica na tela de entrada. As classes Java e as migrações SQL do pacote coincidiram byte a byte com a release anterior.

Formatação, tipos e lógica do frontend passaram. Uma aba Chromium da demo em 360 px permaneceu aberta no serviço anterior até receber o aviso de atualização. Cancelar manteve a versão anterior na aba. Confirmar ativou a PWA publicada e recarregou Pedidos com a faixa recolhida.

Na demo, passaram 12 combinações de Pedidos, Acessos, Cozinha e Minha conta em 360, 768 e 1280 px no Chromium. Em cada uma, o aviso offline apareceu, a faixa voltou a ocupar zero pixels ao reconectar e a barra e o título conservaram suas posições. A consulta manual na entrada da equipe confirmou o acesso ao banco, e o Cardápio abriu sem esse diagnóstico.

O cenário S06-UI03 passou nos cinco projetos de navegador contra o mesmo JAR em HTTPS e PostgreSQL isolado. O cenário verificou rolagem, menu, teclado e recuperação após o modo offline.

## Navegação fixa e administração da Gestão — 2026-11-18

O candidato local deriva de `223feac` na branch `codex/sprint-09-catalogo-ofertas`. A Gestão e a Cozinha ganharam rolagem independente do menu e do conteúdo. A barra superior, o título e a ação principal continuam visíveis durante a rolagem. A administração usa o padrão compacto nos dois temas. **Equipe** reúne os vínculos dos funcionários e **Acessos** abre a matriz de permissões por módulo e perfil.

O novo salvamento da matriz usa a mesma versão da política e grava os perfis alterados numa única transação com auditoria. As permissões existentes foram reaproveitadas sem migração. Os contratos e a interface estão descritos em [Acessos](11_ACCESS_CONTROL.md) e nas [diretrizes da Gestão](09_UI_GUIDELINES.md#densidade-da-gestão).

Build com PWA `f31515c71366d06e41fd`. O ambiente isolado do Mac serviu o JAR `ec5d787883a78cbb7a745fdf16913a9ae7a307a90a714b27698bdbadc2a959f1` por HTTPS, com PostgreSQL de teste. Passaram formatação, tipos, lógica do frontend, o probe Chromium de formulários com API simulada e 27 testes de acesso em PostgreSQL.

Passaram 23 combinações distintas de jornada e navegador no mesmo JAR. Elas cobrem matriz e reautenticação, último administrador, cadastro e horários de unidades, regiões, conexão OAuth fictícia, convites, prazos, eventos e exportação. A rolagem, o salto para o conteúdo e o aviso offline passaram no Chromium desktop, tablet e celular, Firefox e WebKit. A reexecução confirmou a correção do seletor da matriz no celular e usou a massa completa de eventos para validar revogação. A checagem visual com dados simulados cobriu as oito telas nos dois temas em 360, 768, 1280 e 640 pixels CSS. A última largura reproduz o espaço de 1280 pixels a 200% de zoom.

O provedor OAuth dessa rodada é fictício. A homologação integrada no Hermes continua adiada por decisão do proprietário. O próximo marco é executar a matriz completa por perfil e unidade no candidato homologado, com evidências de tela, API e dispositivos físicos.

O publicador do Mac promoveu o commit local `b8eb10c` na [demo](https://demo.localhost:8095) às 18h10, com JAR `b24948fb5b4cca8e7d12b590e7ab6b83e0d0c49d9e7b8131f13f506d79bb3ff8` e a mesma versão da PWA. As 37 migrações coincidiram com a release anterior. O Chromium confirmou a navegação autenticada pelas oito telas em 48 combinações de largura e tema, a posição fixa do menu e do cabeçalho em Pedidos e a abertura da matriz com retorno de foco. A conferência na demo preservou as permissões existentes.

## Sprints 06 a 09 na demo local — 2026-11-18

Os quatro incrementos foram publicados em sequência na [demo](https://demo.localhost:8095). O menu Dia a dia inclui a [Cozinha](https://demo.localhost:8095/cozinha), com a mesma navegação e os mesmos temas de Pedidos. A [auditoria de dados por tela e perfil](evidencias/cobertura-pedidos-comandas-2026-11-18.md) também estendeu os detalhes de pedidos, comandas e cobranças.

| Entrega | Evidência no Mac |
| --- | --- |
| [06 · Conta e tema](28_SPRINT_06.md) | 15 combinações de jornada e navegador aprovadas com PostgreSQL. Em 21 pares de rota e perfil, a revisão da demo em três larguras e dois temas passou nas 126 combinações. |
| [07 · Cozinha e expedição](29_SPRINT_07.md) | 20 combinações aprovadas. A revisão do menu na PWA `6c6e8cc0d33bbdcf84ff` passou nas 42 combinações de sete perfis, três larguras e dois temas. Com as mesmas 12 entregas, a expedição passou de zero para três, cinco e seis pedidos inteiros na primeira tela de celular, tablet e desktop. |
| [08 · Vendas e pendências](30_SPRINT_08.md) | 32 casos distintos de PostgreSQL aprovados. A primeira execução de navegador encontrou o limite de login. Após o vencimento, a reexecução no mesmo JAR passou nas 10 combinações, sem casos ignorados ou instáveis. |
| [09 · Catálogo e ofertas](31_SPRINT_09.md) | A consulta paginada e a separação por unidades passaram nos dois testes dedicados em PostgreSQL. Os preços de R$ 14,00 e R$ 17,50 foram conferidos nas filiais correspondentes pela gestão, API e cardápio nos cinco projetos de navegador. |

O commit `d6fb229` inaugurou a [publicação automática no Mac](22_PRODUCTION_RUNBOOK.md#demo-local-do-mac-a-cada-incremento). O serviço confirmou o JAR `9882acdfd4eab2bfa143a74f555447890b55f05938fc4a3ed3bd9a26cf0dc153` e a PWA `bf7521a0469a3964c5a0`. Em abas abertas, o aviso **Nova versão disponível** oferece **Atualizar aplicativo**. A verificação anterior, do commit `b54bd75`, passou nas 20 combinações de navegador das jornadas de composição do pedido, valores de comanda, financeiro e navegação da Cozinha.

A inspeção do pedido assistido encontrou o banner promocional do cardápio ocupando espaço antes dos produtos. Em `b9fd9bc`, **Novo pedido** passou a abrir na seleção dos produtos. O fluxo automático confirmou o novo JAR `f90e180d410eb99a2b8d37642c773d4021234e85b8c4ac73f5006557ab6e89ba` e a PWA `f3d963994bd3cce8f68e` na porta 8095. Os 13 testes do publicador passaram, incluindo um merge por avanço rápido, preservação de alterações apenas documentais e retorno à versão anterior após falha de saúde.

No release `d6fb229`, a seleção integrada local utilizou 38 pares distintos de cenário e navegador. Na primeira rodada passaram 30. O cenário administrativo passou a selecionar a filial da sua própria oferta e o perfil de Expedição passou a ser localizado na região Minha conta. Depois dessas correções de teste e da expiração do limite de login que afetou dois casos financeiros, os oito pares restantes passaram. As reexecuções incluíram cinco pares já aprovados para conferir regressão. O resultado de 38/38 considera cada par uma vez e cobre os percursos alterados de conta, tema, catálogo, preparo, unidades, expedição e financeiro.

No release `b9fd9bc`, o pedido assistido e o serviço de mesa passaram no Chromium desktop e celular. A conferência pelo menu real da demo passou nas 126 combinações de rota e perfil, largura e tema, com um título principal visível por página e sem rolagem horizontal do documento. As larguras foram emuladas no navegador.

No GitHub, as execuções [da Sprint 06](https://github.com/victormontibeller/restaurant-manager/actions/runs/44236868966) e [da Sprint 08](https://github.com/victormontibeller/restaurant-manager/actions/runs/44236868952) passaram em frontend e em 490 e 491 testes de backend, respectivamente. Ambas reprovaram na auditoria npm e passaram na auditoria Java. Em uma execução paralela do mesmo SHA da Sprint 06, o espelho Ubuntu retardou o download dos pacotes de navegador e o limite de vinte minutos interrompeu a suíte Java. As quatro branches receberam uma janela de 45 minutos para executar os mesmos checks.

Os [PRs 06](https://github.com/victormontibeller/restaurant-manager/pull/17), [07](https://github.com/victormontibeller/restaurant-manager/pull/18), [08](https://github.com/victormontibeller/restaurant-manager/pull/19) e [09](https://github.com/victormontibeller/restaurant-manager/pull/20) são cumulativos e estão abertos para revisão. A auditoria npm encontrou o [alerta de severidade alta em picomatch](https://github.com/advisories/GHSA-fc5q-39xc-vjpf). O gate segue obrigatório. A homologação integrada por perfil e unidade no Hermes foi adiada pelo proprietário.

## Sprint 08 — 2026-11-18

A [revisão de vendas e movimentos](30_SPRINT_08.md) amplia consultas por unidade, período e canal e separa as duas filas de triagem. A Sprint 07 passou em 20 combinações de preparo, expedição, unidades e permissões em cinco projetos de navegador contra HTTPS e PostgreSQL reais no Mac. A demo serviu a PWA `f0351ec59583576078d2`.

## Sprint 07 — 2026-11-18

A [cozinha e a expedição](29_SPRINT_07.md) incluem preparo por arraste e consulta compacta. As medições em amostra controlada e os limites da validação constam no documento da sprint. Na revisão integrada da Sprint 06 passaram os 15 cenários por projeto de navegador (Chromium, Firefox e WebKit), além de 126 combinações de navegação e layout na demo.

## Sprint 06 — 2026-11-18

Base `1a3d01f`. Perfil próprio, campos estruturados e tema compartilhado na [Sprint 06](28_SPRINT_06.md). Dois testes de perfil em PostgreSQL passaram. O build da PWA `bbe2c4d7bc0c1b86eb63` e o JAR `d9e6aabcf1da4627a37a41ef57d52e8cfb535c96da6612fa0ce1a262bca36065` estão na demonstração local em 8095. A migração V29 foi aplicada em cópia no cluster dedicado e restaurada em um banco novo, preservando a versão anterior. Validação no Hermes adiada pelo proprietário.

## Integração da Gestão compacta — 2026-11-16

A branch `codex/integrar-gestao` integra o snapshot local `7f9cfd9` à
`main` em `7413987`, que já contém a PR #15. O merge em clone isolado
preservou a revisão do cliente. A fila compacta tem apresentação própria
na Gestão e usa o detalhe compartilhado com os pedidos do cliente, o
pedido assistido e a Cozinha. Menu lateral, tema escuro e formulários
compactos seguem as [diretrizes da interface](09_UI_GUIDELINES.md).

A PWA validada foi `c8f94e77c2c03bf55996` e o JAR usado nas jornadas tem
SHA-256 `93e65a79433e870e0c50bde36ddb9543fbfa7ded6030c604e9be5fb9083f04db`.
Formatação, tipos, lógica, templates no Chromium, Firefox e WebKit,
build e verificação do repositório passaram. A API passou em 76 testes de
rotas, convites e fundação com PostgreSQL 18 isolado. O candidato contém
os mesmos arquivos de backend em bytes que o JAR da demo local.

Na conferência da Gestão em 1280 × 900, 768 × 1024 e 360 × 800, a fila
mostrou nove, oito e dois resumos completos antes da rolagem,
respectivamente. Pedidos e os cinco cadastros ficaram sem rolagem
horizontal nas três larguras. Passaram a expansão pelo teclado, o
retorno de foco no menu, a persistência do tema escuro e a navegação
para o cardápio público. A conferência foi reexecutada após aguardar
a lista preenchida e permitir a renovação da sessão de mesa.

Passaram 62 combinações dirigidas com HTTPS e PostgreSQL isolados, entre
catálogo, funcionamento, PWA, fundação, identidade, convites, pedidos e
financeiro. O pagamento externo usou um provedor fictício. A primeira
execução de S03-UI12 no Chromium móvel media a paginação após o envio, quando o
carrinho vazio encerra o formulário. A medição foi movida para antes do
envio. A reexecução validou a paginação e a confirmação do pedido.

Homologação integrada, provedor real e testes em aparelho físico
seguem pendentes.

## Revisão da área do cliente — 2026-11-16

A branch `codex/revisao-frontend-clientes` partiu da `main` em `1f3feb6`
em clone isolado. A [PR #15](https://github.com/victormontibeller/restaurant-manager/pull/15)
inclui o redesign da jornada do cliente e o 404 público. A preparação preservou
o checkout original, inclusive os 36 arquivos ainda não rastreados.

A contagem de itens vem do serviço de carrinho. A prévia conserva a quantidade
de configurações excedentes. O configurador recebe o controle de origem para
restaurar o foco. O detalhe usa o contexto para selecionar a apresentação,
reaproveita o corpo operacional e calcula etapas e orientação a partir do
pedido. O relógio usa a frequência correspondente ao prazo e ao tempo exibidos.
Saíram o aviso duplicado do carrinho, as variantes legadas de pagamento pessoal,
o input redundante do detalhe e o seletor de rótulo oculto substituído por
`sr-only`. Tipografia, superfícies e espaçamento comuns usam os estilos do
cliente. [Diretrizes](09_UI_GUIDELINES.md#cardapio-do-cliente).

A versão da PWA validada foi `3bd5494f83d653cd7065`. Código e testes estão no
commit `1f1ca3a`. O JAR usado nas jornadas tem SHA-256
`a78ce6c36368d26924c4d43b6f1d0f20b207ebe8722c62f3994b8c63a08c1842`.
Formatação, tipos, lógica, build e verificação do repositório passaram.
Templates passaram no Chromium, Firefox e WebKit. Rotas, fundação e convites
passaram em 76 testes de backend com PostgreSQL 18 isolado.

| Jornadas dirigidas | Combinações aprovadas |
| --- | ---: |
| Fundação e diagnóstico | 9 |
| Catálogo, favoritos e carrinho | 10 |
| Horários públicos | 5 |
| Cadastro, recuperação, verificação e convites | 16 |
| Pedidos, Minha mesa, atendimento assistido e cozinha | 25 |
| Endereços e checkout com provedor simulado | 10 |
| PWA, abertura e 404 | 23 |
| **Total** | **98** |

Os cinco projetos cobriram Chromium em 360 × 800, 768 × 1024 e 1280 × 900,
Firefox desktop e WebKit desktop conforme cada jornada. O service worker
offline foi verificado no Chromium. A inspeção de 21 combinações de rota
e largura passou a 200% de zoom sem rolagem horizontal. A medição de contraste
de texto passou em 20 combinações. O filtro recebeu foco por teclado, em
seguida devolveu o foco ao botão ao fechar com Escape.

Na primeira rodada, o probe de horários precisava carregar o catálogo real
após a consolidação dos nomes de canal. A lógica passou depois desse ajuste.
A asserção do aviso offline foi vinculada à região da PWA e o catálogo foi
reexecutado nos cinco projetos. A tecla de navegação no 404 do WebKit foi
ajustada à configuração do macOS. A conta fictícia de verificação foi renovada
e a jornada voltou a passar. Os relatórios locais mantêm as rodadas iniciais e
as reexecuções.

Homologação integrada, validação com provedor real e instalação em aparelho
físico seguem pendentes.

## Rodapé do cliente e avisos da PWA — 2026-11-16

A [demonstração local](https://demo.localhost:8095/cardapio) serve o frontend
`5d5e7b246a308340cc9f` com o mesmo JAR da publicação anterior. Foram conferidos
os 36 arquivos do build, os índices das rotas e a saúde por HTTPS. A publicação
preservou o processo da demo e guardou os arquivos substituídos para retorno.

O rodapé do cliente apresenta instalação como ação discreta quando o
navegador a oferece e avisos quando a rede cai ou há atualização. O cardápio
deixou de consultar o diagnóstico do servidor. A área interna mantém a
consulta e a recuperação manual. O rodapé móvel reserva a altura medida da
navegação fixa.

Build, formatação, tipos e lógica passaram. S02-PWA01/02 passaram nas três
larguras no Chromium, com API e PostgreSQL isolados. O prompt de instalação
foi simulado; o service worker e a troca de versão foram exercitados.
Na primeira rodada de fundação, S00-UI02 esperava foco no seletor que o
redesenho moveu para o diálogo Filtros. A asserção foi atualizada para a busca
visível do cardápio e os nove pares da fundação passaram na reexecução. Na
demo, foram conferidos a altura zero do bloco vazio, os avisos, a ação de
instalação e o acesso ao rodapé acima da navegação fixa a 360, 768 e 1280 px.

## Abertura da PWA, links inválidos e aceite de convite — 2026-11-16

A [demonstração local](https://demo.localhost:8095/cardapio) serve a PWA
`942a9e0c687e403941fe`. O JAR integrado tem SHA-256
`bfc90e625ea89f55404846398ce1b865e643db329bd960b680b33cb07876da32`.
O pacote foi preparado sobre a base local `1f3feb6`. A publicação reiniciou
somente a JVM da demo e preservou o certificado, o banco `rm_dev`, os chunks
de versões anteriores e o pacote de retorno. As 36 migrações são idênticas.

Manifesto, cor de abertura e ícones usam terracota. A falha de inicialização
do Angular mostra um painel com recarga por teclado. Links públicos inválidos
abertos diretamente mostram HTML com status 404 e atalhos para Cardápio e
Minha mesa. A página funciona sem JavaScript. As rotas da API e as respostas
de autorização mantêm seus contratos. O formulário de convite ganhou ações
primária e secundária com alvos de 48 px. [Diretrizes](09_UI_GUIDELINES.md#politica-implementada-na-sprint-2).

O backend passou 76 testes de rotas, fundação e convites com PostgreSQL 18
isolado. A revisão final manteve classes, recursos e dependências de backend
idênticos em bytes fora do frontend. Formatação, tipos, lógica e build
passaram.
A rodada inicial de navegador passou nos 21 pares dirigidos, mas a conferência
visual encontrou rolagem horizontal no cabeçalho de convite a 200%. O cabeçalho
foi ajustado e o E2E de aceite incorporou essa verificação. No build final,
passaram os 15 pares de PWA e recuperação e os seis pares de convites
(S01-UI17/19) em 360 × 800, 768 × 1024 e 1280 × 900 no Chromium. Na demo
republicada, a inspeção confirmou foco e zoom de 200% sem transbordamento
horizontal e contraste mínimo de 6,32:1 nos botões verificados. Foram
conferidos a saúde, os assets e o 404 por HTTPS. Instalação em aparelho
físico e homologação integrada seguem pendentes.

## Jornada do cliente com o visual do cardápio — 2026-11-15

A [demonstração local](https://demo.localhost:8095/cardapio) serve a PWA
`ce45f8f955e4992ad3b1`. Os 36 arquivos, o índice de 14 rotas e a saúde
foram conferidos por HTTPS. **Minha mesa**, **Minha conta**, os formulários
de acesso, o configurador, o pagamento, os horários e os avisos receberam
o mesmo padrão visual do cardápio. [Diretrizes](09_UI_GUIDELINES.md#minha-mesa-conta-e-acesso).

No Chromium, foram conferidas as larguras 360, 768 e 1280 px. A conta
usou login e leitura da demo, com endereços fictícios nas imagens. O diálogo
usou produto, imagem e cotação da API da demo. As capturas da mesa usaram
um atendimento fictício simulado e foram complementadas pela jornada de mesa
com API e PostgreSQL de teste. Foram verificados foco, zoom a 200%, alvos de
48 px e acesso às ações em telas estreitas. A página de rota inexistente foi
conferida no roteador Angular com o shell carregado para o cenário.
As capturas foram entregues na conversa.

Build, formatação, tipos, lógica, templates no Chromium e verificação dos
links locais passaram.
Com a API HTTPS e o PostgreSQL 18 isolados, o build intermediário
`1a4f6cbe5f4eb0bfeb8a` passou em mesa, pedido assistido e teclado offline
(S03-UI02/08/09 nas três larguras) e cadastro, recuperação e verificação
(S01-UI10/11/13/14/20/21 em 360 px). O build `c56ef0fcc73f6f0a9c7f` passou
em catálogo e cotação nas três larguras (S02-UI03), conta e endereços
(S04-UI01) e pagamento (S04-UI08, provedor simulado) em 360 px.
No build publicado, foram verificados a jornada de mesa (S03-UI02), horários
sem conexão e após reconexão (S02-UI02), a abertura offline sem dados privados
em cache e a atualização da PWA (S02-PWA01/02), todos em 360 px.
Na primeira execução, o teste de horários esperava o texto anterior. A
asserção foi ajustada para conferir a orientação e o horário de consulta.
O certificado fictício bloqueou duas execuções da abertura offline. A prova
passou com a exceção de certificado aplicada ao processo descartável do
Chromium na API isolada. O banco de teste foi encerrado e a demo segue ativa.
Firefox, WebKit e a matriz integrada de homologação permanecem pendentes.

## Meus pedidos, acompanhamento e itens do carrinho — 2026-11-14

A [demonstração local](https://demo.localhost:8095/pedidos) serve a PWA
`022a1c6b03f1edbea4fc`. O acompanhamento mostra estado, orientação e etapas
no topo. Em 360 px, o estado e a etapa de retirada ficaram visíveis antes da
primeira rolagem. O carrinho mostra a miniatura do produto quando disponível,
descrição e composição por unidade. A cotação continua usando as linhas
originais do carrinho. [Diretrizes da interface](09_UI_GUIDELINES.md#meus-pedidos-e-acompanhamento).

Os 36 arquivos do build, o índice de quatro rotas e a saúde foram conferidos por
HTTPS. Em 360 × 800, 768 × 1024 e 1280 × 900, o Chromium verificou lista e detalhe
com pedidos fictícios existentes, foto do hambúrguer, opções do combo e cálculo
do carrinho. Os cenários de espera de pagamento, fila de mesa, entrega em curso,
conclusão e cancelamento também passaram com respostas simuladas. Não houve
envio de pedido na demo. Tipos, formatação, lógica e build passaram.

No candidato funcional `b02d33641dd3c2b48fe3`, passaram S02-UI03 e
S03-UI01/03/07 nas três larguras em Chromium, com API e PostgreSQL isolados.
S03-UI10/11 passaram em 360 px, cobrindo revogação do acesso, interrupção
do SSE, atualização por consulta periódica e reconexão.
O acompanhamento direto em 360 px exibiu as mudanças reais de estado até
**Para retirar**, devolveu à lista e ocultou o pedido da outra conta, com
404 da API. A alteração final empilhou sequências de cinco ou mais etapas
no celular. O build publicado passou novamente no acompanhamento direto
e no S03-UI01 em 360 px. S04-UI08 passou em 360 px no mesmo build com o
emulador de pagamento local, incluindo retorno sem confirmação, nova
tentativa e estorno fictício. Firefox, WebKit e a homologação integrada
permanecem pendentes.

## Carrinho e finalização na demonstração local — 2026-11-14

O [carrinho do cliente](https://demo.localhost:8095/carrinho) recebeu a
[apresentação responsiva do cardápio](09_UI_GUIDELINES.md#carrinho-e-finalização).
A revisão usa composição e preços expansíveis por item. Em telas estreitas,
a ação de revisão ou confirmação acompanha a rolagem acima da navegação
inferior, e o botão de envio ocupa a largura do formulário. O checkout orienta
o visitante a entrar e retorna ao carrinho na mesma aba.

A PWA `41f8a2f373b18c405085` foi publicada na porta 8095. Os 37 arquivos,
quatro rotas e a saúde coincidiram com o build por HTTPS. Na demo, o Chromium
em 360 × 800, 768 × 1024 e 1280 × 900 verificou edição, remoção, estado vazio,
cotação, detalhes, foco da revisão e da finalização e bloqueio offline. Em
360 px, foram verificados também texto ampliado a 200%, botões acima da
navegação inferior, ação fixa durante a rolagem de seis configurações e
retorno do login com dois itens preservados. Nenhum pedido foi enviado
na demo. Build, formatação, tipos e lógica passaram.

No candidato funcional `38aeb5a7e37840e3c1dd`, passaram 18 pares no Chromium
com API e PostgreSQL 18 isolados. S02-UI03, S03-UI01/03/07/08 e S04-UI08
passaram nas três larguras, cobrindo cálculo e reconfirmação, envio, cozinha,
recuperação, retirada, delivery, modo offline e pagamento com simulador local.
No build publicado `41f8a2f373b18c405085`, S02-UI03 e S03-UI01/08 passaram
novamente em 360 × 800, incluindo envio pela API isolada. A homologação
completa, Firefox e WebKit permanecem pendentes.

## Cardápio de bistrô contemporâneo na demonstração local — 2026-11-14

O [cardápio público](https://demo.localhost:8095/cardapio) usa o
[novo padrão da vitrine](09_UI_GUIDELINES.md#cardápio-do-cliente).
Nas capturas do Centro, canal Retirada, o banner passou de 136 para 248 px em
1280 × 900 e de 92 para 102 px em 360 × 800. No celular, a faixa de categorias
e o primeiro prato completo aparecem antes da rolagem, com o prato começando
63 px mais acima que na versão anterior. O painel abre pela base no celular e
fica centralizado em 768 e 1280 px. As três larguras passaram sem rolagem
horizontal da página. Em 360 px, a ampliação de texto a 200% fez o banner
crescer sem cortar o título. O contraste calculado do terracota nos fundos
claros testados ficou entre 5,40:1 e 6,32:1.

O build Angular/PWA `9d37a64db3d3c10cfee6` passou 9 de 9 E2E no Chromium
com API e PostgreSQL 18 isolados. Em cada uma das três larguras passaram
[S02-UI03 e S02-UI-PERFIS-CLIENTES](evidencias/cobertura.md#sprint-2-integrada--validação-local-concluída)
e S03-UI01. As duas asserções preliminares ajustadas verificam o aviso de
offline e leem quantidade e nome em elementos separados. A reexecução passou
no mesmo conjunto. Formatação, tipos, lógica, build e verificação do
repositório passaram. Os cinco checks de templates passaram com o Chrome
local. A execução padrão de templates parou pela ausência do Chromium do
Playwright. Firefox, WebKit e a matriz completa de homologação permanecem
pendentes.

A sessão de depuração havia encerrado. O serviço HTTPS foi iniciado na mesma
porta 8095 com a configuração existente e o banco `rm_dev` na porta 5432.
Os 37 arquivos do build, o índice de quatro rotas e a saúde foram conferidos
por HTTPS. A verificação na demo incluiu teclado, foco, simulação de perda de
conexão e de canal fechado e a prévia com quatro configurações e cinco itens.
A prévia exibiu três linhas e uma configuração excedente. O link abriu o
carrinho com todos os itens, e o servidor calculou o resumo sem envio de
pedido. As capturas lado a lado foram entregues na conversa.

## Cardápio do cliente na demonstração local — 2026-11-14

O [cardápio público](https://demo.localhost:8095/cardapio) usa a direção visual
[clara com terracota](09_UI_GUIDELINES.md#cardápio-do-cliente). Na primeira tela
de 360 × 800 px, o banner mediu 92 px, ante 283 px, e a primeira categoria e
o primeiro prato completo passaram a aparecer antes da rolagem. O preço fica
junto ao título e a descrição completa aparece ao abrir as opções.

O build Angular e da PWA `d2abfd03c2767557e2f6` foi publicado na porta 8095.
Índice, arquivos compilados e saúde foram conferidos por HTTPS. No Chromium,
o cardápio consultou a API da demonstração em 360, 768 e 1280 px. Passaram o
filtro por categoria, a busca, a abertura e o fechamento do produto por teclado,
o retorno do foco e as verificações de largura. Em 360 px, foram simuladas
perda de conexão e resposta de canal fechado. A consulta de favoritos e a
navegação para o carrinho passaram com a conta de cliente. O Administrador
abriu a vitrine do pedido assistido com a unidade vinculada ao contexto.
Formatação, tipos, lógica e build passaram. A matriz completa de homologação
permanece pendente.

## Gestão compacta na demonstração local — 2026-11-13

Os arquivos estáticos do build validado, com PWA `3c8af36b931bbe52a34a`,
foram publicados na [Gestão da demonstração](https://demo.localhost:8095/gestao/pedidos).
O Java da sessão VS Code continuou na porta 8095 e o PostgreSQL `rm_dev`
continuou na porta 5432. O índice, o service worker e os arquivos compilados
servidos por HTTPS coincidiram com o build. Os arquivos com hash da versão
anterior foram preservados para abas abertas. [Evidência local](evidencias/gestao-compacta-2026-11-12.md#publicação-na-demonstração-local).

## Gestão compacta — 2026-11-12

Base local `1f3feb69d1b9` (PR #14 integrado). A fila de Pedidos foi reformulada
primeiro. O mesmo padrão foi aplicado a Cardápio, Mesas e comandas, Unidades e
horários, Equipe e acessos e Convites. O alternador do cabeçalho guarda a
preferência claro/escuro no navegador. O menu lateral manteve a estrutura e as
proporções da versão anterior. [Diretrizes da gestão](09_UI_GUIDELINES.md#densidade-da-gestão).

[Evidência local e reexecuções](evidencias/gestao-compacta-2026-11-12.md). A
comparação visual usa o build original e o candidato com a mesma massa
simulada. A regressão funcional usou API HTTPS e PostgreSQL `rm_test` próprios
no Mac. A matriz completa do release integrado permanece pendente.

## Depuração no VS Code no Mac — 2026-11-12

O F5 iniciou o Spring Boot em Java 21 com o `.env` local e, em sequência,
o Angular e a sessão de depuração no Chrome. O cardápio HTTPS na porta 4200
exibiu nove produtos fictícios via proxy para a API na porta 8095, conectada
ao `rm_dev` local. Typecheck do frontend, links locais e padrões de segredo
passaram. A verificação foi dirigida à partida e à leitura do cardápio.
O [runbook](22_PRODUCTION_RUNBOOK.md#depuração-no-vs-code-no-mac) descreve a configuração.

## Recuperação da demonstração e acesso pelo Postico — 2026-11-11

O login falhou porque o PostgreSQL da demonstração perdeu arquivos essenciais
em `/private/tmp`. A execução do limpador de temporários do macOS coincidiu
com o intervalo de alteração do diretório. Os registros não identificam a
origem de cada exclusão.

O dump de 10/11 às 21h48 BRT foi conferido e restaurado primeiro em uma
instância isolada. A pedido do proprietário, `rm_dev` foi restaurado também
em `127.0.0.1:5432`, no PostgreSQL local usado pelo Schools e pela Loja 3D.
Os OIDs dos bancos existentes foram conferidos antes e depois. A cópia da
demonstração usa os dados do momento do backup. A [configuração local](22_PRODUCTION_RUNBOOK.md#demonstração-no-postgresql-local-do-mac)
documenta o acesso pelo Postico e os limites do runtime compartilhado.

O JAR local `8315b9c80ece…e5191`, baseado em `925bda4` com alterações de
runtime na cópia de trabalho, está servido em `https://demo.localhost:8095`.
Três testes da guarda passaram. Frontend, dependências e migrações coincidem
com os do JAR anterior. O smoke HTTPS no Mac confirmou duas unidades e login,
identidade, logout e revogação da sessão nos sete perfis. O túnel temporário
do Windows foi encerrado a pedido do proprietário.

A configuração privada da demonstração passou para `.env`. A raiz oferece
links locais para `.env`, `ACESSOS.txt` e `ACESSOS.html`, ignorados pelo Git.
O novo leitor reproduziu os valores do JSON anterior, arquivado na área
privada. A troca de formato vale na próxima partida da aplicação.

## Painel da cozinha — publicado na demonstração, 2026-11-10

Branch `codex/painel-cozinha-tres-colunas`, base `a4efb90`,
[PR #13](https://github.com/victormontibeller/restaurant-manager/pull/13).
Aplicação final `4c0f19375a2f7f0f437f8579da4a7b0fc460893f`,
JAR `1501b7d71ae2c87859087bd1e367b00e064a779c05c8094870838292eeeb4a84`.
Monitor com três colunas, abas responsivas, cartão próprio, preparo parcial,
ações rápidas, totais/páginas no servidor e som ativável. Sem migration nova.

Backend: 468 testes/69 suítes, zero falhas/erros/skips, com classes Java
conferidas como idênticas no artefato final. Frontend: tipos, formatação,
22 grupos de lógica e 15 probes de templates; a cozinha foi reexecutada nos
três navegadores após os ajustes de áudio e acabamento. Auditorias: npm zero;
112 componentes Java sem achados, com bibliotecas iguais no JAR final.
CI #218 aprovada após a correção do áudio; #220 do acabamento em execução
no momento do registro. Consulte a PR para o estado atual.

Publicado em `https://demo.localhost:8095/cozinha`, API PID 58766 saudável.
Na versão final: 15 verificações API, 26 UI integradas e 13 de runtime
aprovadas, incluindo perda de resposta real após commit e recuperação idempotente.
Capturas de 360/768/1280 inspecionadas. Backup privado concluído antes da troca;
dados, acessos, TLS e PostgreSQL 59175/55432 preservados. Dez pedidos fictícios
novos foram mantidos para revisão, sem recebimentos. Uma sessão temporária de
teste exposta por erro da ferramenta foi revogada, sem trocar senhas.

[Implementação, tentativas, artefatos e resultados](evidencias/painel-cozinha-2026-11-10.md).
A matriz global, PWA instalada, som físico e gates externos permanecem pendentes.
Os registros finais são documentais, posteriores à publicação, e não alteram
os bytes da aplicação ou o ambiente da demonstração.

## Demonstração local após o merge — 2026-11-10

O proprietário solicitou atualizar a demonstração para iniciar testes manuais.
Publicado em `https://demo.localhost:8095` o JAR validado `681963ff…79e8`,
construído em `469f3a4` e equivalente ao código do merge `0040e01` da PR #11.
Não houve rebuild. Backup privado concluído antes das migrações, com API/jobs
parados e PostgreSQL compartilhado preservado. Public está em V8; template e
empresa da demonstração em V28. Dados e acessos anteriores foram preservados.

Nova API PID 37152 saudável com TLS validado. O smoke de API/arquivos aprovou
39 verificações, incluindo sete perfis, duas unidades e nove produtos por
catálogo. Os sete perfis autenticaram também pela UI; o complemento dirigido
de catálogo desktop/mobile e gestão do Administrador passou, com cinco capturas
inspecionadas. A passagem inicial do roteiro ficou reprovada e preservada;
checks restantes dos outros perfis, PWA e matriz completa continuam pendentes.
As 13 verificações finais do runtime passaram. API e PostgreSQL foram deixados
em execução. Pagamentos online e serviços externos continuam sem ativação.

[Versão, backup, verificações e uso da demonstração](evidencias/demo-local-atualizada-2026-11-10.md).
Este incremento operacional é posterior ao merge da PR #11 e é registrado em
uma PR exclusivamente documental. Os relatos anteriores descrevem as respectivas
etapas e não substituem o estado atual acima.

## Integração da revisão — autorização e rastreabilidade, 2026-11-10

O proprietário solicitou incluir todas as alterações na PR, autorizou o merge
em `main` e pediu sincronizar o checkout local. A integração usa a
[PR #11](https://github.com/victormontibeller/restaurant-manager/pull/11), que
registra o resultado e o SHA do merge. A aplicação continua na árvore validada
em `469f3a4`; o head `8b2d002` passou também na
[CI #210](https://github.com/victormontibeller/restaurant-manager/actions/runs/42909066400).
O complemento desta integração é somente documental, com conferência de links,
padrões de segredo e diff; não representa nova execução da aplicação.

O registro manual de 07/11 foi conferido sem credenciais literais ou dados
pessoais e incluído com identificação histórica; uma cópia original permanece
privada. A matriz de 420 pares, novas capturas e demais pendências abaixo
continuam abertas. Integrar o código e sincronizar Git não executa deploy,
migrations ou reinício da demonstração.

## Revisão geral e limpeza — encerramento no escopo solicitado, 2026-11-10

Correções implementadas na branch `codex/revisao-geral-pre-testes`, base
`07ae83f`, [PR #11](https://github.com/victormontibeller/restaurant-manager/pull/11).
O proprietário orientou **encerrar após backend e auditorias, registrando a
nova matriz como pendente**. Não iniciar outra rodada de navegador por este
encerramento. O candidato corrigido não tem aprovação integral de UI,
homologação Linux ou piloto.

Fonte da aplicação: `469f3a4f14915ffdc907e151146335556d9b79fc`.
JAR local: `681963ff3a43bde825cd31e66040661a7b8c630ccd690a1afce5b626ab6279e8`.
As atualizações posteriores de encerramento são documentais e não alteram
os bytes da aplicação, testes ou scripts validados.

- Backend local: **464 testes / 68 suítes**, zero falhas, erros ou skips.
- Frontend local: formatação, tipos, 21 grupos de lógica, 12 combinações de
  templates (quatro probes × três navegadores) e build aprovados.
- [CI #208](https://github.com/victormontibeller/restaurant-manager/actions/runs/42905565646):
  249 testes de scripts, 464 backend e checks frontend aprovados no mesmo SHA.
  Mac: 239 scripts portáveis na rodada anterior; dez casos Linux executados na
  CI, sem chamá-los de skips aprovados. Não somar camadas/rodadas.
- Auditorias locais e CI: npm sem vulnerabilidades reportadas; 112 componentes
  Java sem achados na consulta OSV.
- **Pendente no candidato corrigido:** matriz de 84 cenários × cinco projetos
  (420 pares), 56 capturas novas, contraste e recuperação financeira integrada.
  As regressões S03-UI06/S03-UI12/S04-UI08 foram implementadas, mas ainda não
  executadas na matriz. Compilação não substitui sua execução.

Escopo corrigido: checkout substituído e inbox durável, retenção OAuth,
scheduler dos prazos, revogação da expedição, rotas PWA, período do relatório,
inventário compartilhado de build e apresentação móvel/histórico de pagamento.
Removidos `luxon` sem uso e diagnóstico de convite duplicado, cujos casos úteis
foram incorporados ao teste Angular real. Migrations novas public V8 e tenant
V28; migrations anteriores preservadas.

A rodada 01 (`66a9825`, JAR `ba612c4b323c2afaf26191e6875c37d8b195d0892cca55a3e9104636b7dd46b7`)
ficou reprovada: 384/420 pares sem falhas nos executados, 36 não executados por
quota e seis reprovações nas 56 capturas (T12/T13 mobile; T08/T19 desktop/mobile).
Recuperação financeira e contraste 38/38 passaram naquele JAR, sem atribuição
ao candidato corrigido. A falha de formatação inicial de `ac4ef66` e as
reexecuções de retenção/templates também foram preservadas.

Raízes privadas: `rm-cleanup-20261110` (rodada reprovada) e
`rm-cleanup02-20261110` (build corrigido e encerramento). API 6953 e simulador
6605 da rodada 01 encerrados por identidade; candidato 02 não foi iniciado
como serviço nem recebeu massa/matriz nova. Bloqueio temporário de suspensão
encerrado. Demonstração 32641/8095, PostgreSQL 59175/55432 e bancos de outros
projetos preservados. O arquivo manual local não versionado mantém o hash
inicial. As alterações documentais anteriores foram preservadas.

[Achados, remoções, resultados e recibos](evidencias/revisao-geral-pre-testes-2026-11-10.md)
identificam cada rodada. Próxima etapa, quando retomada: executar a matriz e
inspeção visual completas sobre o candidato corrigido. Linux, Mercado Pago
sandbox, e-mail/infraestrutura externos, aparelhos reais, aceite assistivo,
backup operacional e piloto continuam pendentes. Não houve merge em `main`,
deploy ou mudança na demonstração nesta revisão.

## Sprint 5 — PR #10 integrado, 2026-11-10

Merge informado pelo proprietário e confirmado no GitHub em 2026-11-10:
[PR #10](https://github.com/victormontibeller/restaurant-manager/pull/10),
head `afdbacedcefa4dcd20e5c92d6d54d55677092ffb`, merge
`07ae83f196ae4525ff8cc592c335eed1326a9b15`. A árvore integrada é idêntica
à do head validado. A `main` local foi atualizada por fast-forward e seu HEAD
coincide com `origin/main` nesse merge.

A [CI Fundação #196](https://github.com/victormontibeller/restaurant-manager/actions/runs/42742965282)
foi reconferida como aprovada no head final do PR. Os resultados Mac/CI abaixo
continuam válidos nos escopos registrados; esta sincronização não executa
novamente a aplicação nem comprova homologação Linux. O arquivo manual local
não versionado foi preservado, com o mesmo SHA-256.

Esta confirmação e o status da Sprint 5 ficam como alterações documentais
locais, sem commit ou push direto em `main`. Não houve deploy, reinício de
serviço ou migration nesta sincronização. **Próxima etapa:** inventário e
implantação do release identificado no Linux isolado, seguidos da matriz
completa e dos ensaios operacionais nesse ambiente. Serviços externos e piloto
continuam pendentes. As seções seguintes preservam o estado de cada execução
na ocasião.

## Sprint 5 — validação Mac/CI concluída, 2026-11-09

Parcela autorizada concluída na branch `codex/sprint-05-registro-entregas`,
[PR #10](https://github.com/victormontibeller/restaurant-manager/pull/10),
base `main` integrada em `5ea8324`. Aplicação testada em
`730949c55ce13cd4a64743d45d7d6868094d296f`, JAR
`123f48ee1a2d58ee890067ea76121c10762ab52cb9baedae73de2bd6f97d0efd`.
As atualizações posteriores de encerramento são documentais; não alteram as
fontes, fixtures, harness ou bytes usados na validação.

- Matriz final: **415/415 pares**, 83 cenários nos cinco projetos, mesmo JAR/PID
  41317 e início observado 22:20:13 (UTC−03); zero falhas, ausentes, skips,
  retries ou instabilidade. **56 capturas** das 28 telas revisadas em desktop/mobile.
- Contraste: **38/38 casos** em uma rodada nova, sem falhas ou revisão pendente.
  Três textos com contraste insuficiente e três avisos funcionais obsoletos
  corrigidos; a matriz anterior interrompida em 313 pares permanece reprovada.
- CI #194 em `730949c`: **244 testes de scripts e 452 backend**, zero falhas,
  erros ou skips, checks Angular/build e auditorias. Mac: 234 scripts portáveis,
  435 backend no build inicial e 51 dirigidos na rodada complementar aprovada.
  Não somar essas camadas como uma única suíte.
- Recuperação financeira repetida no JAR corrigido: perda efetiva de resposta,
  dois reinícios próprios, uma cobrança/um recebimento/uma devolução e R$ 20,00
  devolvidos, diagnósticos normalizados; provedor fictício, sem restore externo.
- Ensaio09 aprovado: banco/mídia/chaves pré-backup, manutenção e retorno por OID,
  carga de 641 requisições sem erros, pool, transporte e diagnósticos. Executou
  JAR `55df989f8b83`; 506 entradas backend e scripts conferidos como idênticos
  no candidato corrigido, sem atribuir ao novo JAR uma execução que não fez.
- Cleanup aprovado: API/provedor próprios encerrados por identidade; clone09
  parado; demonstração 8095 e PostgreSQL 55432 preservados. Cópia antiga da
  Sprint 4 removida, documento oficial e arquivo manual local preservados.

[Resultados, falhas/reexecuções e recibos](evidencias/sprint-05-validacao-mac-ci-2026-11-09.md)
e [cobertura por cenário](evidencias/cobertura.md) identificam a execução.
Os relatórios privados ficam fora do Git. Não houve merge do PR #10 nem mudança
na `main`, deploy Linux ou produção nesta etapa.

**Próxima etapa:** inventariar e implantar release identificado no ambiente Linux
isolado; executar ali instalação/systemd/proxy, manutenção/restore e matriz
completa no SHA servido. Continuam pendentes Mercado Pago sandbox,
domínio/HTTPS e e-mail externos, backup operacional/metas e responsáveis,
treinamento, aparelhos reais, aceite assistivo e acompanhamento do piloto.
Nenhuma pendência restante é apresentada como teste local aprovado.

As seções abaixo preservam o histórico das tentativas e seus estados na ocasião.

## Sprint 5 — correção após revisão visual, 2026-11-09

O primeiro candidato `55df989f8b83` foi rejeitado visualmente: T11 negava
pagamentos existentes; a auditoria textual encontrou também regiões negadas e
prazo de checkout fixado indevidamente em 15 minutos. Os três avisos e a
expectativa existente do E2E foram corrigidos; formatação/tipos passaram.
Matriz 01 interrompida entre lotes com 313 pares aprovados/102 não executados,
sem aprovação integral. API 30923 e provedor 20173 encerrados por identidade;
demo 32641/8095 e PostgreSQL 59175/55432 preservados. Evidências antigas intactas.

Preparação do candidato 02 em `/private/tmp/rm-s05-final02`, com build, fixtures,
contraste e matriz415 novos. A CI #192/452 backend/244 scripts e o ensaio09
continuam provas dos respectivos escopos anteriores; não aprovam os textos
corrigidos. Não encerrar a etapa Mac/CI sem a nova execução e revisão visual.
Linux real, serviços externos e piloto seguem pendentes.

## Sprint 5 — conclusão das validações Mac/CI em andamento, 2026-11-09

O proprietário autorizou concluir os testes possíveis no Mac/CI, corrigir falhas
e remover a cópia antiga da Sprint 4. Continuação na branch
`codex/sprint-05-registro-entregas`, base documental `17e9573`,
[PR #10](https://github.com/victormontibeller/restaurant-manager/pull/10).
O escopo passa a incluir executor/gate da matriz integrada, recuperação de
segredos e dados cifrados anteriores ao backup, falha de transporte controlada,
manutenção/retorno em PostgreSQL isolado e reexecuções locais/CI correspondentes.
Resultados ainda em execução não contam como aprovados.

Incremento verificado: 435 testes backend em PostgreSQL real, sem falhas,
erros ou skips; checks Angular e auditorias aprovados. Corrigidos três textos
de baixo contraste no shell da equipe e melhorada a legibilidade do placeholder
de produto. Frontend recompilado e JAR local
`55df989f8b83bec803188daa80d2d28a41aa97269f278755abf9d24db9263e7a`
gerado; os 506 componentes backend permanecem idênticos aos testados.
Os 234 testes portáveis de scripts passaram no Mac, sem skips. Dez métodos
que usam `/proc` aguardam reexecução integral na CI deste incremento; a rodada
exploratória completa no Mac não é marcada como aprovada. Massa nova preparada
sem reset de quotas. Matriz de navegador, ensaios adicionais e novos testes de
fronteiras de autorização ainda estavam em andamento nessa etapa.

Incremento seguinte: 17 casos backend acrescentados e **51/51 testes dirigidos
aprovados** na rodada 02, incluindo regressões. A rodada 01 preservada teve duas
falhas de expectativa dos novos testes, corrigidas sem alterar o produto:
reconciliação final de checkout e instante variável de consulta do relatório.
Oráculo 28 ações × seis perfis, concessão/revogação em cinco perfis, negativos de
unidade/tenant e timeouts HTTP reais agora têm prova local. A suíte integral
esperada de 452 testes ainda aguarda a CI do novo head. O ensaio integrado no
clone foi iniciado; seu resultado não é aprovado antecipadamente.

Ensaio financeiro 02 aprovado no mesmo JAR: perda real de resposta HTTP de
cobrança e devolução no simulador local, dois reinícios próprios, exatamente
uma cobrança/um recebimento/uma devolução e R$ 20,00 devolvidos. Diagnósticos
somente leitura detectaram os dois estados incertos e sua normalização.
A tentativa 01 foi preservada como reprovada: o assert de diagnóstico rodava
antes da convergência assíncrona dos dois estados. O harness passou a aguardar
essa convergência com prazo limitado; o cenário inteiro foi repetido, sem reset
de contadores nem reutilização de aprovação da tentativa anterior.

Ensaio integrado 09 aprovado em 2026-11-09, JAR `55df989f8b83`: 33 dumps,
18.859 tabelas/146.606 linhas e 293 empresas, inventários iguais; 104 imagens,
segregação HTTP e configuração recuperadas. Manutenção sintética recusada pelo
JAR e retorno ao banco original aprovado sem downmigration. Sessão e token
anteriores ao snapshot passaram com as chaves restauradas e falharam com chaves
erradas; uma captura, sem reuso. Carga: 641 requisições/zero erros; Hikari real:
187 amostras, pico quatro conexões e zero threads esperando. Proxy TLS perdeu a
resposta efetivamente; pedido/job retomados sem duplicação. Diagnósticos locais
normalizados e cleanup sem erros. Matriz final/contraste/CI ainda em execução.

CI #192 aprovada em `cbb1e19`: 244 testes de scripts, incluindo os métodos
Linux `/proc`, 452 backend/zero falhas, erros ou skips, checks Angular e
auditorias. O reforço posterior de timeout/reserva passou nessa suíte integral.
Contraste concluído nas 38 configurações distintas do plano, sem falhas ou
revisões pendentes; recibos distinguem lotes e PIDs. A matriz de 415 pares está
em execução no PID 30923/JAR `55df989f8b83`, com revisão visual das capturas.

Removida a cópia não versionada `18_SPRINT_04-LAPTOP-HO4BA7QG.md` após comparar
seu hash e conteúdo: a única diferença era o status antigo. Documento oficial
da Sprint 4 e arquivo manual local preservados. Nenhum banco/serviço original
foi alterado por essa remoção. Linux real, serviços externos e piloto continuam
fora desta execução; as pendências serão atualizadas conforme a evidência final.

## Sprint 5 — consolidação documental, 2026-11-09

Publicação autorizada pelo proprietário em nova branch
`codex/sprint-05-registro-entregas`, baseada na `main` integrada em `5ea8324`.
Alteração restrita ao arquivo da Sprint 5 e a este checkpoint: entregas locais,
resultados já executados, confirmação do merge do PR #9 e pendências explícitas.
Homologação Linux e piloto permanecem pendentes; nenhum critério externo é
aprovado por esta atualização. Os dois arquivos locais preexistentes continuam
fora do commit. Validação desta mudança é documental, sem reexecução da aplicação.
Conferidos 831 arquivos, links/padrões de segredo, seis âncoras locais e
`git diff --check`; sete entregas locais marcadas, sem fechamento de Linux/piloto.

## Sprint 5 — merge confirmado, 2026-11-09

Por autorização explícita do proprietário no chat, o
[PR #9](https://github.com/victormontibeller/restaurant-manager/pull/9) foi
mesclado em `main`: head `c768c808eba4e7e8ab072591f44a6f89b643f3e1`,
merge `5ea8324ab9dfeeba53d09f5ea9caa7f0c1e7a6c7`.
A árvore do merge é idêntica à do head revisado, sem alteração adicional.

A [CI Fundação #186](https://github.com/victormontibeller/restaurant-manager/actions/runs/42692093114)
foi reconferida como aprovada no head do PR: 180 testes de scripts,
435 backend, checks Angular e auditorias. A `main` local foi atualizada por
fast-forward e seu HEAD coincide com `origin/main` em `5ea8324`.
Os dois arquivos não versionados preexistentes mantiveram seus hashes.

Esta confirmação foi inicialmente mantida como atualização local do checkpoint
e acompanha agora a consolidação documental em branch própria, sem commit/push
direto em `main`. As seções abaixo preservam o
histórico anterior ao merge. **Homologação Linux e piloto continuam pendentes**,
assim como matriz completa, sandbox Mercado Pago, domínio/HTTPS externo,
e-mail real e demais dependências operacionais. Nenhum deploy, reinício de
serviço ou migration foi executado durante esta integração.

Complemento documental solicitado pelo proprietário: o
[arquivo da Sprint 5](19_SPRINT_05.md) passou a marcar as entregas locais
concluídas e registrar os resultados finais da tentativa 08, da CI #186 e do
merge. Os critérios de fechamento técnico/Linux e piloto permanecem abertos.
Os critérios de carga, restore e recuperação identificam a evidência local
parcial e a validação ainda necessária para seu fechamento no Linux.

## Sprint 5 — revisão final do PR #9, 2026-11-09

Revisão solicitada pelo proprietário na mesma branch, base `main` em `8888234`.
Corrigidos manifesto incompleto, omissão de tenant com schema ausente e caminho
inseguro nas opções do PostgreSQL. A [revisão final](evidencias/revisao-final-sprint-05-2026-11-09.md)
registra cenários, correções e reexecução independente da tentativa 07.

**50 testes focados aprovados**, mais positivo/negativo da guarda de cobertura
em PostgreSQL real somente leitura. **Tentativa 08 aprovada integralmente**:
517 fontes/configurações/assets conferidos, mesmo JAR `6afe9354cac1`,
17.467 tabelas/146.623 linhas restauradas, 104 imagens verificadas,
625 requisições sem erros e recuperação sem duplicação. Processos próprios
encerrados; serviços e dois arquivos locais originais preservados.

O [PR #9](https://github.com/victormontibeller/restaurant-manager/pull/9) recebe
as correções e deve sair de rascunho somente com a CI aprovada no head final.
Descrição e [checks do PR](https://github.com/victormontibeller/restaurant-manager/pull/9/checks)
registram SHA/resultado da publicação, conferíveis na retomada. Sem merge,
auto-merge, deploy ou produção. Não reutilizar a CI #184 do head inicial para
aprovar o novo commit.

**Linux/homologação e piloto continuam pendentes**, inclusive implantação e
matriz completa, Mercado Pago sandbox, domínio/HTTPS externo, e-mail real,
backup operacional, responsáveis, treinamento e aceite de operação.
Próxima ação após a revisão: merge pelo proprietário; implantação Linux em
etapa própria autorizada, com inventário do estado real e gates correspondentes.

## Sprint 5 — preparação local concluída, 2026-11-09

Branch `codex/sprint-05-preparacao-homologacao`, criada a partir da `main`
integrada em `8888234602d6c2fbbc596a6180e0d2f7349d56c6`; remota conferida no
mesmo SHA. Atualização pendente do merge da Sprint 4 preservada abaixo.
Os dois arquivos locais preexistentes permanecem intactos e fora do commit.

Implementação inicial publicada em `d57d8df2341c5791049da23ebc42c07132c5d217`,
[PR #9](https://github.com/victormontibeller/restaurant-manager/pull/9)
para `main`, com escopo exclusivo de preparação local. Conferir o head e o
resultado dinâmico da [CI do PR](https://github.com/victormontibeller/restaurant-manager/pull/9/checks)
na retomada; a confirmação documental posterior não altera o JAR ou o harness
ensaiados. Sem merge, auto-merge ou produção.

Escopo autorizado: revisão operacional e ensaios com dados fictícios no Mac.
Roadmap, fontes de execução e runbook atualizados; ensaio reproduzível e perfil
de carga versionados. Instalação Linux recusa Mac antes de escrever;
contrato de runtime acrescenta grupo opcional validado de pagamentos, preservando
isolamento da credencial owner e sem override de provedor fictício em hml.
Tentativas, correções e limites estão na
[evidência local](evidencias/sprint-05-preparacao-local-2026-11-09.md).

**Tentativa 07 aprovada integralmente no Mac**, JAR
`6afe9354cac1c402672a0dcedab0be97098650d3f45f5b67bb4fbf96601861de`;
507 fontes/configurações de aplicação conferidas com o manifesto do build local.
Backup de 31 lotes no mesmo snapshot; restore comparou 17.467 tabelas e
146.623 linhas. Massa de mídia acrescentada apenas no clone teve segundo
backup/restore com escritores parados: 104 imagens/3 empresas, bytes/referências
conferidos e negativos HTTP entre empresas aprovados. Pacote de configuração
efêmero recuperado por hash; não demonstra recuperação das chaves originais.

**635 requisições de carga, zero erros**, quatro clientes/20 s; p95 29,028 ms.
SIGKILL/restart da API e interrupção de conexão transacional passaram: um pedido,
cancelado pelo prazo durável, sem histórico duplicado nem recebimentos. Retomada
24,840 s; atraso sintético de job 20,712390 s. Medições não definem capacidade
do Linux nem metas de RPO/RTO. **43 testes focados passaram**; a exploração geral
no Mac registrou dependências `/proc`, sem skips ou aprovação artificial.
Esses testes passaram na [CI Fundação #184](https://github.com/victormontibeller/restaurant-manager/actions/runs/42667236141),
head `26084bf363cd615435fc6c0fd28ca30bc2eefd46`: 173 testes de scripts e
435 backend, zero falhas/erros/skips no backend, checks Angular e auditorias.
CI não é implantação/matriz no servidor Linux. Links/segredos, âncoras,
compilação Python e diff conferidos.

API/cluster próprios encerrados; portas 8090/55433 livres, demonstração saudável
no mesmo PID 32641 e PostgreSQL original preservado. Tentativas e recibos privados
mantidos para diagnóstico, rótulo `sprint05-20261109-6afe9354cac1`; nenhum processo
temporário ativo. Hash do recibo integrado:
`25b41c1a7c28535128e793c1ac2ae79d26fe4fea3e179c20455f48619e83e148`.

**Deploy: não publicado.** Nenhum novo SHA observado ou último release validado
no Linux é atribuído a esta preparação. Implantação e matriz completa Linux,
Mercado Pago sandbox, domínio/HTTPS externo, e-mail real e piloto continuam
pendentes. Próxima etapa própria: inventariar o Linux, preparar checkout limpo e
build identificado, revisar manutenção/retorno para o schema realmente existente,
implantar em homologação e executar a matriz completa no SHA servido. Responsáveis,
treinamento, serviços externos e aceite de operação condicionam o piloto real.

## Sprint 4 — merge confirmado, 2026-11-09

O proprietário informou o merge e a integração foi conferida no GitHub:
[PR #8](https://github.com/victormontibeller/restaurant-manager/pull/8),
head `182fcabaa2d0824bcaf3c92543a8bbc8e9014de5`, integrado em
`8888234602d6c2fbbc596a6180e0d2f7349d56c6`. A árvore do merge é idêntica à
do head revisado, sem mudança adicional na aplicação.

[CI Fundação #180](https://github.com/victormontibeller/restaurant-manager/actions/runs/42611802725)
concluída com sucesso no head do PR. Isso é CI, não homologação no Linux.
A `main` local foi sincronizada por fast-forward com `origin/main` em `8888234`.
Os dois arquivos não versionados preexistentes foram preservados integralmente.

Esta confirmação atualiza somente o checkpoint local, sem commit/push direto
em `main`. As seções abaixo conservam o histórico anterior à integração.
**Linux/Hermes e homologação continuam pendentes**, assim como as integrações
reais e demais gates externos já registrados. Nenhum deploy, reinício de serviço,
migração de ambiente ou avanço para a Sprint 5 foi realizado nesta confirmação.

## Sprint 4 — implementação e validação local concluídas, 2026-11-09

Execução autorizada no chat. Branch `codex/sprint-04-delivery-pagamentos`, base
`7b522e7` (PR #7 integrado). Revisão final local aprovada em 2026-11-09;
implementação commitada em `d356ef10c4843aadfe0247b66bc3e072bd6abb8b` e publicada no
[PR #8](https://github.com/victormontibeller/restaurant-manager/pull/8), aberto para `main`. Sem merge
ou publicação em produção. Arquivo manual não versionado preservado.
Organização por domínio e camadas mantida, contratos e fontes normativas atualizados.

Implementados: recebimentos/ajustes/reservas/devoluções, regiões e endereços,
expedição/ocorrências, OAuth/checkout/inbox/reconciliação, captura operacional
de e-mail e relatório por unidade/fuso. Migrações public V7 e tenant V22–V27
aplicadas exclusivamente em `rm_test`. P07/P08 e limites externos estão no
registro central e nas fontes de negócio/integrações.

**JAR validado localmente:**
`6afe9354cac1c402672a0dcedab0be97098650d3f45f5b67bb4fbf96601861de`.
PID observado na matriz: **53922**; raiz privada
`/private/tmp/rm-sprint04-candidato05`. **435 testes backend/63 XML**, zero
falhas, erros ou skips. Alterações posteriores foram de frontend; hashes das
fontes backend e **506 entradas de classes/recursos/libs idênticas** comprovam
a correspondência do backend empacotado com a regressão completa executada.
Formatação, tipos, 20 grupos de lógica, 12 combinações de templates, build/PWA,
npm e OSV aprovados; 37 estáticos conferidos byte a byte, 112 pacotes Java sem avisos.

**405 pares únicos aprovados no mesmo JAR/PID:** 45 Sprint 4, 65 pedidos/mesas/cozinha
e 295 regressão. Chromium 1280/360/768, Firefox e WebKit; um worker, zero skips,
retries ou flaky. Consolidação revalidou relatórios originais, fontes e fixtures.
**13 capturas inspecionadas**, separadas da contagem automatizada.
Dois reinícios reais após resposta perdida de cobrança/devolução passaram:
uma cobrança, um recebimento, uma devolução de R$ 20,00 e pedido cancelado.
Provedor HTTP fictício persistente e captura local de mensagens; sem credenciais reais.

Falhas e reexecuções preservadas: comanda vazia, evento da reconciliação,
identificação de parcelas pelo snapshot e atualização do painel aberto sem
apagar rascunhos. A regressão intermediária revelou massa com outros
administradores; nova massa isolada passou na proteção do último administrador.
Orientação obsoleta da tela de acessos corrigida. Nenhuma aprovação de navegador
de candidato anterior foi herdada; nenhuma quota ou conta anterior foi resetada.

Evidências privadas, snapshot das fontes e manifestos em
`/Users/mac/.local/share/restaurant-manager-manual/evidencias/sprint04-20261109-6afe9354cac1`. Relato:
[evidência da Sprint 4](evidencias/sprint-04-local-2026-11-09.md).
Processos do candidato e simulador encerrados após a validação. Demonstração
8095/`rm_dev` (PID 32641) e PostgreSQL local (PID 59175) preservados.

**Pendentes:** Linux/Hermes e homologação, por solicitação explícita;
sandbox/habilitação Mercado Pago, URLs públicas, envio real, aparelhos físicos,
tecnologia assistiva, restauração operacional e piloto. Próximo passo externo:
homologar o release integrado no Linux quando solicitado, seguindo o runbook
e a matriz completa. Validação local não encerra esses gates.

Revisão de publicação: [revisão final da Sprint 4](evidencias/revisao-final-sprint-04-2026-11-09.md).
Fontes e relatórios originais revalidados; formatação, tipos e lógica repetidos
sem alterar a aplicação. PR aberto; CI deve ser conferida no head publicado,
separadamente da validação local e da homologação Linux pendente.

## Redesenho — concluído e publicado na demonstração local, 2026-11-08

Entrega aberta para revisão no [PR #7](https://github.com/victormontibeller/restaurant-manager/pull/7),
de `codex/redesenho-frontend` para `main`. A implementação e as evidências já
estavam commitadas em `638e70f`; este incremento documental registra a abertura.
A CI do head do PR deve ser conferida separadamente dos testes locais abaixo.

Branch `codex/redesenho-frontend`, base `14ca980` (PR #6 integrado). Fonte da
aplicação `c991bd89eef693901a265f0940ea9830a1472430`; ajuste final exclusivo do
teste em `a408cae`. Cliente, gestão e cozinha separados, tema de bistrô com
Spartan/Tailwind, abas da cozinha e navegação por ações/unidades, conforme
[ADR 0003](adr/0003-spartan-navegacao-por-area.md). Nome público, filtros antes da
paginação e fallback SPA explícito implementados. Migrações e escritas preservadas.

**JAR validado e servido em `https://demo.localhost:8095`:**
`3df1f92ce34dd9cc1868a1fdc76252b980e5a4294ebf9c6ed3f909eb26fa9411`.
Estado `validado-localmente`, escopo `mac-local`. Acessos, certificado e dados
anteriores preservados; backup consistente e arquivos de reversão disponíveis.
Quatro exemplos de fila/preparo parcial acrescentados às duas unidades, sem
pagamentos reais. Sete acessos conferidos. O arquivo manual preexistente do
proprietário permanece fora do commit.

**407 testes backend completos + 360 pares únicos de navegador aprovados**,
sem falhas/erros/skips na suíte backend e sem skips, retries ou instabilidade na
seleção final da matriz. 65 pedidos/mesas/cozinha + 295 de regressão, 72 por
projeto: Chromium 360/768/1280, Firefox e WebKit. Mesmo JAR/PID, PostgreSQL real
exclusivo `rm_test`; demonstração em `rm_dev`. PostgreSQL local 18.4/Homebrew,
Java 21.0.9, Node 26.0.0 e Playwright 1.64.1. As rodadas históricas 402 + 38 não
são somadas aos 407 finais.

Formatação, tipos, 20 grupos de lógica, 12 grupos de templates nos três motores,
build/PWA e npm audit aprovados. Inicial 286,19 kB; limites 450/600 kB mantidos;
33 arquivos públicos PWA. Catálogo interno: nove combinações de motor/largura,
teclado, painéis e toque 48 px. Demonstração: 42 verificações de rotas/navegação,
30 de smoke e nove combinações área/largura. Vinte capturas efetivamente
inspecionadas; uma captura prematura rejeitada foi substituída com espera correta.

Chrome nativo no release final: zoom 200%, viewport/scrollWidth 896 px, diálogo
clientWidth/scrollWidth 638 px e retorno de foco ao acionador. Zoom restaurado a
100%. Pares principais de contraste calculados; aparelhos físicos/leitores de
tela permanecem pendentes. PWA mantém APIs/dados privados/escritas fora do cache.

A correção final alterou somente a sincronização do teste de upload. Todo o
catálogo foi repetido; 77 pares de famílias inalteradas do mesmo JAR/PID foram
revalidados por recibos, sem aprovações de outros candidatos. Snapshots, política
restrita e falhas preservados. Consolidação SHA-256:
`7d1fd87308224eabe802bb92bc9d2cf340ff5e0f41df1e37981121e4ffe0e978`.

Relato completo: [evidência do redesenho](evidencias/redesenho-frontend-2026-11-08.md).
Cópia privada permanente dos relatórios/JAR/capturas:
`/Users/mac/.local/share/restaurant-manager-manual/evidencias/redesenho-20261108-3df1f92ce34d`.
API de testes 32335 encerrada; 8089 liberada. Demonstração 8095 saudável e
PostgreSQL preservado.
Sem merge em main nem publicação em produção. Próximo passo externo: Linux/Hermes
(S01-UI29/31), aparelhos físicos/PWA, tecnologia assistiva e critérios do piloto.

## Sprint 3 — revisão concluída localmente, 2026-11-07

Implementação e revisão local concluídas na branch
`codex/sprint-03-pedidos-mesas-cozinha`, sobre a base
`d9fde9968ab2ce154abecffe66e171788aae1770`, reconferida em `origin/main`.
Implementação publicada em `a6902bd2b06a0fa336a911d076975ca5f41437b8` e
[PR #6 aberto](https://github.com/victormontibeller/restaurant-manager/pull/6).
O head e a CI são rastreáveis nos [checks do PR](https://github.com/victormontibeller/restaurant-manager/pull/6/checks);
conferir o commit efetivo ao retomar, sem transferir aprovação entre heads.
Merge e deploy não fazem parte desta solicitação; Linux/Hermes e homologação
seguem pendentes.

Pedidos, mesas/comandas, cozinha, cobranças/ajustes e eventos implementados
com organização por domínio. V17–V21 novas; 22 migrations anteriores idênticas
à base. Dez achados de revisão corrigidos, incluindo autorização concorrente,
replay, cancelamentos, paginação, foco/layout, erros de ação e recuperação de
alerta vencido. Fontes canônicas, contratos e [inventário de cobertura](evidencias/cobertura.md)
reconciliados. A [evidência da revisão](evidencias/revisao-final-sprint-03-2026-11-07.md)
preserva falhas, diagnósticos e reexecuções, sem aprovar resultados parciais.

**JAR final:** `d41d3bd2fe429b696064832944626ce97af64151b3292462c85083d1a7df1e9d`.
**365 testes backend/54 XML e 360 pares únicos de navegador aprovados**
(65 Sprint 3 + 295 regressão), sem falhas, erros, skips, retries ou instabilidade
nas seleções finais. JDK 21, PostgreSQL real e roles separadas; original
preservado durante a regressão em clone próprio. 481 insumos conferidos no
verify; matriz no mesmo JAR/PID, com 378 fontes/configurações e harness congelados.

Formatação, tipos, 19 grupos de lógica (18 casos de mesas e seis de contexto),
12 combinações de templates e build/PWA aprovados. Os checks frontend anteriores
permanecem evidência dos mesmos bytes, sem declarar repetição: nove estáticos
idênticos entre JAR13 arquivado, dist e JAR15. Inicial 457,81 kB,
`main-XPAP73HY.js`, PWA `a352c7808d76e4216140`; aviso em 450 kB e limite de erro
em 600 kB preservados. Probes com transporte controlado são distintos dos E2E reais.

Recuperação no mesmo SHA aprovada: API parada antes do alerta e da expiração;
ambos venceram offline. Reinício recuperou um alerta e uma expiração, nessa
ordem e com horário real, dois ajustes, saldo zero e nenhum job restante.
Replay sem duplicação. O alerta recuperado não comprova entrega anterior ao prazo.

Revisão visual: **110 capturas da matriz + cinco complementares Firefox**
efetivamente inspecionadas. As cinco originais de perfis Firefox tinham
limitação de enquadramento; os complementos mostram os cartões atuais e ações,
sem entrar na contagem dos 360 pares. Recortes móveis e prova estática têm
limites explícitos; dispositivos físicos e tecnologia assistiva não foram aprovados.

Auditoria Java: 94 dependências sem achados; npm sem vulnerabilidades nas
dependências inalteradas. Scanner estável: 649 valores privados elegíveis
conhecidos e 311 entradas da aplicação no JAR, sem correspondência privada.
O falso positivo anterior de um literal público de teste foi diagnosticado e
preservado; a varredura não constitui detector universal de segredos.

API de testes 59343 encerrada, porta 8089 sem listener. PostgreSQL 59175 em
55432 foi **preservado ativo**, pois a demonstração manual em 8095 depende dele
com banco próprio `rm_dev`. Original, clones, artefatos e relatórios preservados.
O documento não versionado da atividade manual foi preservado fora deste commit.

Linux/Hermes, homologação, UI29/UI31 com worker/gates reais, 50 smokes, restore
operacional, aparelhos físicos/PWA, tecnologia assistiva e piloto continuam
pendentes. Delivery é controlado/fictício; recebimentos/devoluções de teste usam
fixtures. Pagamentos reais e expedição permanecem para a Sprint 4.

## Histórico da Sprint 3 — implementação local, candidatos07/08, 2026-11-07

Plano autorizado pelo proprietário; base reconciliada `main` limpa em
`d9fde9968ab2ce154abecffe66e171788aae1770` (merge do PR #5). Branch local
`codex/sprint-03-pedidos-mesas-cozinha`; mudanças ainda sem commit/push.
P10 e delivery controlado confirmados no [registro central](00_PROJECT_VISION.md).

Pedidos/financeiro/cozinha, mesas/sessões e frontend integrados, preservando
Controller → Service → Repository e a organização por domínio. V17–V21 novas,
sem alterar migrations anteriores. PostgreSQL 18 local exclusivo, loopback:55432,
banco `rm_test`, roles de migração/runtime distintas; bancos anteriores preservados.
Configuração, fixtures e relatórios ficam fora do checkout, em diretório privado.

**Artefato final08:**
`e828ec28de90d6fdbc4a302fa4df53296d49df00cc12b09e5cba35d0c67344c7`.
Regressão completa novamente executada: **347 testes/49 XML**, sem falhas,
erros ou skips, no JDK 21 e cópia física isolada do PostgreSQL. Cópia encerrada;
integridade do original conferida antes de religá-lo. Formatação, tipos,
18 grupos de lógica, nove probes de templates e build Angular/PWA aprovados:
449,96 kB iniciais, sem avisos, `main-CJUWWDAQ.js`, PWA `d55493c92760c54f75a0`.
O JAR contém os mesmos bytes do build; manifesto final de 378 fontes/configurações.
Os probes de lógica/templates incluem simulação e não substituem os E2E reais.

A matriz completa **350 pares únicos (55 novos + 295 de regressão)** foi aprovada
no candidato07 `2c11a135df8276adc25308d05a594f77c2cb81f5493e7514e0bd85bd1dc6deea`,
com 55 capturas inspecionadas. O delta final contém sete textos em cinco arquivos
TypeScript e o literal de etapa de `StatusController`; não altera regras de
negócio. Os **30 pares dirigidos no candidato 08 passaram**, sem somá-los aos 350
nem declarar a matriz completa executada no hash final. Falhas originais e
reexecuções permanecem preservadas, sem skips/retries/flaky aprovados.

Recuperação `final08b` aprovada no SHA final: parada comprovada antes do prazo,
reinício do mesmo JAR, um alerta, uma expiração, dois ajustes, saldo zerado,
nenhum job restante e replay sem duplicação. A primeira tentativa 08 parou tarde
e foi invalidada; não é evidência de recuperação. Nenhum build, reinício ou
alteração de fixture ocorreu durante os 30 testes no PID 68905. As 30 capturas
focais do candidato 08 foram inspecionadas, sem cortes ou bloqueadores; os limites móveis
e de acessibilidade estão na evidência. API e PostgreSQL temporários próprios
foram encerrados; portas 8089/55432 sem listener. Bancos, cópia e relatórios
privados preservados. O trabalho permanece local, disponível para revisão.
Links/âncoras, referências OpenAPI, diff e scanner privado aprovados; auditoria
independente reconferiu relatórios, fontes e insumos do candidato final.

A [evidência local](evidencias/sprint-03-local-2026-11-07.md) registra os resultados,
falhas, correções, reexecuções e limites. **Linux/Hermes e homologação permanecem
pendentes por orientação expressa.** UI29/UI31 com worker/gates reais, 50 smokes,
restore operacional, dispositivos físicos/PWA, tecnologia assistiva e piloto
não estão aprovados. Sem acesso Linux, deploy, merge ou alteração de produção.

## Revisão final do PR #5 — concluída localmente, 2026-11-06

Proprietário autorizou revisão, correções e merge do PR #5, mantendo Linux e
homologação pendentes. Base reconciliada: `origin/main` em
`19dff9d625d03cdba9d23bf023e88846743dec03`; head inicial limpo
`64ae6f088a143898fd176725151de9dad94579b6`, CI de push/PR aprovada e sem
comentários pendentes. A aprovação inicial não foi herdada pelas correções.

Correções em `219c2e38c266e401a10492d0218b3c3725da12f4`: recuperação de
referências do combo após gravação incerta; orientação EXIF/espelhos aplicada
antes de remover metadados; selects WebKit com altura real de 48 px; leitura
pública de versões pelo serviço de unidades e jobs pelo serviço de tenancy.
Revisões independentes e cruzadas concluídas. Contratos, mensagens, migrations
ou dependências não foram alterados; organização por domínio preservada.

Candidato SHA-256
`ca6b02130fb910e931b4efc110b7567e3f384299dde6b1d3d86f0cb87a1a476b`.
**271 testes backend/35 XML e 295 pares únicos de navegador aprovados**, sem
falha, erro, skip, retry ou flaky nas seleções finais. Os 262 testes existentes
foram preservados e nove regressões acrescentadas. São 59 cenários nos cinco
projetos, 65 lotes, mesmo JAR e PID; 260 fontes/configurações conferidos antes e
depois. Cinco pares PWA usam atualização controlada e 75 isolam falha de
transporte. APIs de negócio e PostgreSQL reais; quotas da matriz preservadas.

Build Angular/PWA, formatação, tipos, 14 scripts de lógica e nove combinações
de templates aprovados. Cinco testes de guardas e sete verificações negativas
nos JARs reais confirmaram HTTPS e recusa de exceção de login ampla. Cinquenta
capturas revisadas; problema visual dos selects WebKit corrigido. Scanner de
valores privados, diff, links e âncoras conferidos. Falhas reproduzidas antes
das correções, reexecuções, contagens e limites estão na
[evidência da revisão final](evidencias/revisao-final-pr-05-2026-11-06.md).

A publicação, o SHA do head, a CI de push/PR e a integração em `main` são
rastreáveis no [PR #5](https://github.com/victormontibeller/restaurant-manager/pull/5).
A descrição registra os resultados do head final; conferir seus
[checks](https://github.com/victormontibeller/restaurant-manager/pull/5/checks),
sem transferir aprovação entre commits. Python completo no Mac não foi repetido;
os 15 erros históricos de `/proc` continuam documentados e separados da CI Ubuntu.

Runtime HTTPS local e PostgreSQL temporários encerrados; portas 8089/55432 sem
listener. Banco, fixtures e relatórios privados preservados. **Linux/Hermes,
homologação, UI29/UI31 com worker/gates reais, 50 smokes, restore, aparelhos
físicos/PWA, tecnologia assistiva e piloto continuam pendentes.** Nenhum deploy
ou acesso Linux. Próximo passo externo: reconciliar o ambiente Linux e cumprir
os gates do novo release quando o proprietário retomar a homologação.

## Refatoração de camadas Java — validação local concluída, 2026-11-06

Todo o backend organizado com imports explícitos, nomes simples e camadas
minúsculas dentro de cada domínio. DTOs compartilhados em arquivos próprios,
entidades encapsuladas e pacotes técnicos separados; carrinho sem repository.
Arquitetura e padrões canônicos atualizados. Contratos HTTP, mensagens,
validações, transações, locks, recursos, migrations e frontend preservados.
Guardas reconhecem os caminhos antigo/novo da configuração JWT e exigem HTTPS;
a exceção histórica de login continua recusando a reorganização ampla.

Implementação `062b344c7c6653d9783de288abd6bf7f7277e47b`, sobre
`b8deed087671123316ad86fcb92d056cf97b24b3`, na branch
`codex/sprint-02-catalogo-pwa`, para revisão no
[PR #5](https://github.com/victormontibeller/restaurant-manager/pull/5).
Novo `git fetch origin` confirmou `main` em
`19dff9d625d03cdba9d23bf023e88846743dec03`. Integração e checkpoint sob
coordenação única; revisões independentes por domínio concluídas.

Novo candidato SHA-256
`f4c942c7e79b01537d068acb0ec195e4d4b70e7f8cdbce5253fe8ce5b770fecb`.
**262 testes backend/35 XML e 295 pares únicos de navegador aprovados novamente**,
sem falha, erro, skip, retry ou flaky nas seleções finais. São 59 cenários nos
cinco projetos, 65 lotes, no mesmo JAR; 253 fontes e PID conferidos antes/depois.
Cinco pares PWA usam atualização controlada e 75 isolam falha de transporte.
API de negócio, autenticação e PostgreSQL reais; quotas não foram redefinidas.

Compilação integrada, build Angular/PWA, formatação, tipos, 13 probes e nove
combinações de templates aprovados. Cinco testes direcionados de guardas
aprovados. Python completo no Mac: 163 testes executados, zero falhas e 15 erros
por ausência de `/proc`; esse resultado local não é aprovação da suíte.
A execução completa no Ubuntu, junto aos checks de push/PR, deve ser conferida
no SHA final publicado nos
[checks do PR](https://github.com/victormontibeller/restaurant-manager/pull/5/checks);
a descrição do PR registra os links e resultados do head, sem herdar a CI antiga.

Oitenta capturas abertas, com a limitação preexistente dos selects nativos
WebKit pequenos preservada e registrada. Diff, links e scanners conferidos;
sem valores privados encontrados no checkout/JAR. Falhas de preparação,
reexecuções, contagens e limites estão na
[evidência da refatoração](evidencias/refatoracao-camadas-java-2026-11-06.md).

Runtime HTTPS local e PostgreSQL temporários encerrados, portas 8089/55432 sem
listener; banco, fixtures e relatórios privados preservados. **Linux/Hermes,
homologação, UI29/UI31 com worker/gates reais, 50 smokes, restore, dispositivos
físicos e piloto continuam pendentes.** Nenhum merge ou deploy. Próximo passo:
revisão do PR e, quando solicitado, reconciliação do ambiente Linux antes da
homologação do novo release.

## Sprint 2 — publicada para revisão, 2026-11-06

Commit de implementação `27e36eac447cd163ad50b55c1bc6fa6552e85622`
publicado em `origin/codex/sprint-02-catalogo-pwa`.
[PR #5](https://github.com/victormontibeller/restaurant-manager/pull/5)
aberto para revisão, sem draft, com base `main` no merge do PR #4
`19dff9d625d03cdba9d23bf023e88846743dec03`. Publicação solicitada pelo
proprietário; nenhum merge, auto-merge ou deploy executado. Este registro
documental acompanha o PR e não altera a aplicação validada localmente.

Antes do commit, os 428 arquivos coincidiram com o manifesto final da validação;
diff, formatação, links e scanners de segredos aprovados. Revisão independente
dos 139 arquivos novos/alterados não encontrou bloqueador de publicação nem
artefato privado. Os testes da aplicação não foram repetidos para publicar:
262 testes backend e 295 pares únicos de navegador permanecem identificados
na [evidência local](evidencias/sprint-02-local-2026-11-06.md).

A CI desta entrega deve ser conferida no SHA exato do head nos
[checks do PR](https://github.com/victormontibeller/restaurant-manager/pull/5/checks);
não herdar aprovação da base ou de outro commit. O workflow executa testes
operacionais no runner Ubuntu, backend com PostgreSQL real e verificações
frontend, mas não executa a matriz completa do release em homologação.

**Linux/Hermes e homologação permanecem pendentes por orientação do proprietário:**
UI29/UI31 com worker/gates reais, 50 smokes, restore e matriz integrada do novo
release. Instalação física/PWA e piloto não estão aprovados. Próximo passo:
revisão do PR; retomar homologação somente quando solicitado, reconciliando
antes o estado real do Linux.

## Sprint 2 — implementação e testes locais concluídos, 2026-11-06

Atendida a orientação de concluir a Sprint 2 localmente, preservando a divisão
por domínio e deixando Linux/homologação pendentes. Branch
`codex/sprint-02-catalogo-pwa`, baseada no merge do PR #4
`19dff9d625d03cdba9d23bf023e88846743dec03`; novo `git fetch origin` confirmou
`origin/main` nessa base. Nesse encerramento local, as alterações ainda estavam
sem commit/push; a publicação posterior está registrada acima. Sem merge ou deploy.

Funcionamento, catálogo/ofertas, adicionais/combos, mídia, favoritos, carrinho
calculado pelo servidor e PWA implementados. Controller → Service → Repository,
DTOs e pastas por domínio preservados; contratos e fontes canônicas atualizados.
V13–V16 aplicadas somente no PostgreSQL local exclusivo `rm_test` (18.4), com
roles de migração/runtime distintas. Mídia segue o [ADR 0002](adr/0002-midia-publica-transacional.md).

Candidato final SHA-256:
`b74888550192ac9fbaa3662ee982e8ab7bbba832981b90890f2c3a5e587326a5`.
**262 testes backend/35 XML e 295 pares únicos de navegador aprovados**, sem
falha, erro, skip, retry ou flaky na seleção final. São 59 cenários nos cinco
projetos, incluindo regressão da fundação e Sprint 1 aplicável localmente.
Cinco pares são a fronteira controlada de atualização PWA; 75 isolam injeção
de falha de transporte. API de negócio, autorização e PostgreSQL são reais.
Build Angular/PWA, formatação, typecheck, 13 scripts de lógica e nove combinações
de templates simulados aprovados. Revisão visual: 50 capturas finais, com
limites de viewport, controles nativos e aparelhos físicos registrados.

Falhas originais e reexecuções preservadas, sem somar tentativas. O fonte da
aplicação, JAR e PID permaneceram iguais durante a matriz final. Correções de
instrumentação posteriores não mudaram a aplicação. Contagens por família,
correções funcionais, arquivos de evidência e limites estão na
[evidência integrada](evidencias/sprint-02-local-2026-11-06.md) e no
[inventário](evidencias/cobertura.md).

Configuração privada e uma senha fictícia expostas em saídas de ferramentas
foram renovadas, com recusa das credenciais antigas e revogação das sessões.
Owner, outras bases e quotas preservados; nenhum segredo no Git. Runtime HTTPS
e PostgreSQL temporários encerrados, portas 8089/55432 sem listener; banco,
fixtures e relatórios privados preservados. Não reutilizar JAR anterior contra
V13–V16 sem verificar compatibilidade.

**Pendência deliberada:** Linux/Hermes não acessado nem alterado. UI29/UI31
(worker/gates reais, dez combinações), 50 smokes, restore e matriz do novo
release em homologação continuam pendentes. A CI conferida é a da base PR #4;
estas alterações locais ainda não têm CI própria. Instalação física/PWA e
piloto não estão aprovados. Próximo passo externo: retomar acesso Linux,
reconciliar estado real e cumprir os gates do novo release quando autorizado.

## Sprint 2 — preparação e primeiro incremento local, 2026-11-06

PR #4 conferido no GitHub como **integrado** pelo proprietário: merge
`19dff9d625d03cdba9d23bf023e88846743dec03`, head revisado
`c5a183a0161c65da25a33199749efdf82d859b9b`. `git fetch origin` confirmou
`origin/main` no merge, com árvore igual ao head revisado. Checkout inicialmente
limpo; branch local `codex/sprint-02-catalogo-pwa` criada dessa base.
Nenhum merge, exclusão de branch ou alteração de histórico pelo agente.

CI do SHA revisado aprovada nos runs
[push 42266479753](https://github.com/victormontibeller/restaurant-manager/actions/runs/42266479753) e
[pull request 42266489123](https://github.com/victormontibeller/restaurant-manager/actions/runs/42266489123).
Logs do segundo confirmam 161 testes Python aprovados no Ubuntu e 186 backend,
zero falhas/erros/skip, além de formatação, typecheck, probes/templates, builds
e auditorias. São execuções repetidas da mesma suíte, não conjuntos somáveis.
Isso resolve a execução desses testes Python em Linux na CI, sem apagar os
15 erros históricos de `/proc` no Mac nem comprovar o ambiente do Hermes.

O acesso SSH configurado respondeu com recusa de autenticação. Não foi possível
reler release, bancos ou processos do servidor. O proprietário orientou deixar
esse acesso para depois e concentrar no desenvolvimento local da aplicação.
Sem nova conexão, deploy, migration ou reativação de supervisor no Linux.
UI29/UI31 com worker/gates reais (10 combinações), 50 smokes e matriz integrada
do novo release permanecem pendentes. Último release **documentado**, sem nova
verificação: `95d278eebb275521ead3299fbb12f067f6e2419c`, JAR
`bb07902c10444312a5bdd8c165efce8278d213de0d11f00d4242cddc8237706d`.

P05/P06/P12/P13 confirmadas pelo proprietário no [registro central](00_PROJECT_VISION.md#premissas-propostas).
[Plano da Sprint 2](16_SPRINT_02.md) dividido em seis incrementos; arquitetura
reconciliada com as pastas reais. S02-01 começa por horários/canais em `unidades`,
com configuração administrativa, disponibilidade pública e migration tenant
V13. Incremento implementado e validado localmente; nenhum entregável completo
da sprint ou novo release de homologação aprovado. Alterações sem commit/push.

Validação final: 208 testes backend/29 XML, zero falha/erro/skip; formatação,
typecheck/build Angular, 10 probes de lógica e 9 combinações de templates reais
aprovados. No candidato local de SHA-256
`f46863929bc69fe5f7da32876798e1024c7812f7efcb99d110aefbbc2d5ebb67`, passaram
10 pares novos S02-UI01/02 e 20 da fundação nos cinco projetos, sem falha, skip,
flaky ou retry. São 30 pares do mesmo JAR, não a matriz integrada de homologação.
Quatro capturas inspecionadas em 360/768/desktop; limites e falhas/reexecuções
preservados na [evidência do incremento](evidencias/sprint-02-funcionamento-2026-11-06.md).

PostgreSQL 18.4 local exclusivo do projeto iniciado em loopback:55432; identidade
SQL `rm_test` e roles `rm_test_owner`/`rm_test_app` conferidas antes da migration.
Credenciais/evidências permanecem no diretório privado rotulado `sprint02-local`.
V13 aplicada somente em `rm_test`. Runtime HTTPS e PostgreSQL temporários
encerrados após as verificações; fixtures, logs e banco preservados fora do Git.
Não iniciar JAR anterior contra V13 sem conferir compatibilidade.

Próximo incremento local: S02-02, categorias/produtos e preço/disponibilidade
por unidade, reutilizando a política de ações. Quando o acesso Linux for
retomado, reconciliar seu estado real e fechar os gates pendentes antes de
atribuir aceite de homologação ao novo release.

## Publicação da revisão pré-Sprint 2 — 2026-11-06 (PR aberto para revisão)

Commit `367a5ef381f09645aaebf90e4be481434ae1dbd1` criado e publicado em
`origin/codex/revisao-pre-sprint-02`. [PR #4](https://github.com/victormontibeller/restaurant-manager/pull/4)
aberto para revisão, sem draft, com base `main` (`b50b9d1`) e branch de origem
conferidas no GitHub. Esta entrega reúne as correções funcionais e o incremento
de legibilidade descritos abaixo; este registro documental acompanha o PR.

Publicação autorizada pelo usuário. Scanner de links/segredos, diff preparado e
`format:check` aprovados antes do commit. A publicação não repetiu as suítes de
aplicação já registradas. Acompanhar a CI no SHA exato do head do PR; não herdar
aprovação de commits anteriores nem confundir CI com homologação operacional.

A publicação do código não aprova o novo release. Permanecem pendentes a suíte
operacional no Linux (161 testes no Mac, com 15 erros ligados a `/proc`), UI29/UI31
com worker/gates reais (10 combinações), 50 smokes e a matriz integrada do novo
release em homologação. Os resultados locais e as falhas/reexecuções estão no
[relatório](evidencias/revisao-pre-sprint-02-2026-11-06.md). Merge e deploy não fazem
parte desta solicitação; a Sprint 2 permanece não iniciada.

## Legibilidade Angular e testes — 2026-11-06 (concluída localmente)

Solicitação posterior à revisão: melhorar leitura dos componentes/testes,
preservando comportamento e a divisão por domínio valorizada pelo usuário.
Branch `codex/revisao-pre-sprint-02`, base `b50b9d1`; correções anteriores
preservadas por snapshot privado antes da formatação. Nenhuma mudança backend.

TypeScript, configurações Playwright e probes CJS formatados; métodos separados
e jornadas longas organizadas em fases. Doze templates e 11 estilos inline
expandidos, mantendo texto/interpolação e semântica CSS. Pastas `identidade`,
`acessos`, `unidades` e `plataforma` preservadas. Prettier 3.9.10 fixado em dev,
sem alterar versões existentes; `format:check` integrado ao CI/build. Convenções
na [fonte de código](10_CODING_STANDARDS.md#legibilidade-e-organização-angular).

Aprovados: `format:check`, typecheck, build Angular, oito probes de lógica, seis
combinações de templates reais (dois probes × três motores) e layout Chromium
isolado. Dois extratores de fonte foram corrigidos para aceitar whitespace,
com falha anterior e sucesso posterior, preservando asserções funcionais.
Comparação estrutural de 58 arquivos, 12 templates e 11 CSSs aprovada. Os quatro
arquivos do build são idênticos byte a byte ao snapshot anterior, incluindo
`main-7EHWONZT.js`; igualdade também registrada por SHA-256. Scanner de documentos,
links/âncoras, diff e sintaxe do build aprovados.

[Evidência e limites deste incremento](evidencias/revisao-pre-sprint-02-2026-11-06.md#legibilidade-angular-e-testes--incremento-posterior).
Suítes backend/E2E anteriores não foram reexecutadas nem contadas como novos
resultados. Runtime/banco não iniciados. No encerramento desse incremento, as
alterações ainda eram locais, sem commit/push; a publicação é registrada acima.
Linux/homologação continuam pendentes por decisão anterior. Próximo: seguir os
gates do novo release antes do aceite integrado. Sprint 2 não iniciada.

## Revisão pré-Sprint 2 no Mac — 2026-11-06 (concluída localmente)

`main` local sincronizada por fast-forward com `origin/main`,
`b50b9d15eeb1683cf73e7ba9fcf3c1ebed3de3ea`. PR #3 integrado pelo proprietário às
11:17 (Brasília), conferido no GitHub. Correções em `codex/revisao-pre-sprint-02`,
naquele encerramento ainda sem commit/push; antiga branch documental preservada. Sprint 2 não iniciada.

Revisão de identidade, tenancy/plataforma e frontend integrada por um coordenador.
Corrigidos senha branca no provisionamento, domínio SaaS reservado no CLI,
propagação da configuração de domínio, erros de sessão, aviso de convites
pendentes após logout e associação acessível da reautenticação. Regras comuns
reutilizadas e probes frontend centralizados no CI/build. Sem nova migration,
contrato público ou dependência. Revisões independentes finais sem novo bloqueador
concreto de código. Detalhes no [relatório](evidencias/revisao-pre-sprint-02-2026-11-06.md).

Validação local: Java 21.0.9, Node 26.0.0, Python 3.14.7 e PostgreSQL 18.4.
Cluster novo e exclusivo em loopback:55432, banco `rm_test`, roles owner/runtime
distintas; nenhum banco de outro projeto utilizado. PostgreSQL 16 continua a
referência do Linux. Typecheck/build Angular, oito probes de lógica e templates
reais nos três motores aprovados. Backend: 186 testes/27 suítes, zero
falha/erro/skip. Auditorias npm e OSV (94 bibliotecas Java) sem achado reportado.

Matriz local consolidada: 225 pares únicos cenário/projeto aprovados, após as
correções/reexecuções documentadas, todos no JAR de SHA-256
`cbc4014086fb0c7a58ed244a34afe0dae9d9c865ffd761cecd1a951ff6c385bb`.
Falhas originais preservadas, sem duplicar pares ou limpar/ampliar quotas. A
consolidação não transforma uma rodada inicialmente falha em aprovada.
Inspeção visual amostral de 16 capturas; não é auditoria integral de acessibilidade.
Links locais/12 âncoras, scanner de padrões de segredo e `git diff --check` aprovados.

Por decisão do usuário, encerramento local com testes Linux pendentes. Suíte
Python operacional: 161 testes, 15 erros relacionados a `/proc` (inclui subcasos),
zero failures; NÃO aprovada no Mac. Três regressões focadas de configuração de
domínio passaram. UI29/UI31 (10 combinações), 50 smokes de homologação e gates
Linux do novo release não executados. Evidências históricas abaixo não aprovam
estas correções. Nenhum recurso do Hermes foi alterado.

Aplicação e PostgreSQL temporários encerrados; evidências privadas preservadas
em `/private/tmp/restaurant-manager-review-db/`. Não publicar esse diretório,
que também contém fixtures privadas. Próximo: publicar/revisar as correções pelo
fluxo do projeto e executar gates Linux/matriz integrada sobre o novo release;
conferir premissas P05/P06/P12/P13 antes da Sprint 2. Não houve merge ou deploy
pelo agente, nem avanço para a próxima sprint.

## Estado histórico — ciclo35, 2026-11-06

Implementação e validação técnica da Sprint01 concluídas em homologação
fictícia. Entrega integrada ainda PENDENTE do merge do PR #3 pelo proprietário;
nenhum merge/auto-merge nem Sprint02–05. Escopo desta missão termina no handoff
Codex/Mac; setupMac não executado/verificado. Não criar conclusão do projeto.

Aplicação servida/aceita:95d278eebb275521ead3299fbb12f067f6e2419c,
JARbb07902c10444312a5bdd8c165efce8278d213de0d11f00d4242cddc8237706d.
Fonte operacional01e2724; aceitação por fonte imutável3a5d7a7, distinta das
fontes dos testes. Mudanças documentais não exigiram rebuild. Build24XML/
175backend e215pares mutantes da matriz32 reabertos, sem falha/erro/skip/retry/flaky.

Manutenção95 aprovada08:51:56Z:4797tabelas/40457linhas, migrador/contas/negativos,
três partidas nativas e retorno original16389; candidato223048 bloqueado.
Troca composta terminou08:53:28Z no MESMO clonehml135836; nove contas revalidadas,
sem seed/empresa repetidos. Fundação20 terminou08:55:15Z e smoke50 às09:03:18Z;
consolidação285pares exatos do mesmo JAR, sem somar matrizes/partidas antigas.

Aceitação real09:10:43Z; read-back09:11Z confirmou baseline95, estado/candidato/
ledger identidade-aceita, HTTPS/UP/PID896547 e OIDs. Original16392 bloqueado e
baseline449ce3c anterior preservados, NÃO restaurar banco pré-identidade. Após
aceite, recover binário antigo também é recusado; seguir runbook compatível.
Unidades/cleanup recolhidos. Dois revisores independentes; sete critérios
rastreáveis e causa HQL fria encerrada delimitadamente, sem garantia global de
performance.56capturas anteriores e dez viewports hml complementares revisados,
com limites explícitos, sem alegar aparelhos físicos ou páginas não mostradas.

Primeira consolidação recusou fonte dentro do próprio checkout, antes de
intenção/aceite; runner imutável separado resolveu sem modificar guarda ou
recibo. Não reconstruir/repetir suítes aprovadas por essa recusa.

Relatório privado navegável gerado09:16:10Z:285cenários e70links existentes
conferidos por parser, sem credenciais/fixtures no relatório. ACESSO.md0600
preservado. Isso não representa execução do setupMac.

Branch hermes/sprint-01-identidade-acessos, PR #3 aberto, base main. Última
base publicada/CI conferida antes deste registro:3a5d7a7; consultar head e checks
reais no GitHub, não inferir CI de commit documental posterior. Publicação do
handoff e estado final do PR são relidos e registrados também no STATUS privado.
Próximo responsável: proprietário revisa/integra PR3, prepara e valida ambiente
Mac antes da próxima sprint. Nenhum gate pendente foi convertido em aprovação.
[Evidência35](evidencias/sprint-01-retomada-ciclo-35.md) ·
[Handoff utilizável](27_HANDOFF_CODEX_MAC.md).

## Encerramento — ciclo34, 2026-11-06

Aviso efetivo de orçamento quase esgotado recebido após preflight operacional;
depois somente escritas obrigatórias de handoff, sem novas verificações.
Sprint01 NÃO concluída. Sem manutenção nova, deploy, promoção, merge ou STOP.

Matriz32 terminou:215pares únicos/10parcelas no JAR95, sem falha/skip/retry/flaky;
todos JSONs/hashes/stats/coberturas reabertos. Unidade inactive/MainPID0 às08:34Z;
preflight posterior confirmou candidato recolhido/cgroup ausente e locks livres.
56imagens vinculadas:26principais/20complementos/10adicionais. Contrato visual
validado com notas de limites; complete=true refere-se às capturas-alvo, NÃO
à Sprint nem a páginas/controles não mostrados. Aceitação permanece false.

Manutenção95 NÃO iniciou: preflight adicional chamou verify_policy com dev,
mas esse helper aceita somente test/hml e recusou antes de systemd-run. É erro
do comando de coordenação, não falha do produto; não ampliar a guarda. Políticas
test/hml passaram; verificações posteriores de conexões/runtime não executaram
nessa tentativa. Repetir somente preflight corrigido e manutenção após conferir
estado real, sem repetir matriz/build/seed. Dev deve ser conferido separadamente,
nunca admitido na manutenção. Recibo de preflight não chegou a ser gravado.

Publicado3a5d7a7/PR3 OPEN draft/base main/head/corpo relidos; ambos checksCI
aprovados, log175backend/160Python conferido. Estes registros finais ficam
LOCAIS após o push. Hml97/UP/PID754824, clone135836/original16392 bloqueado e
baseline449ce3c preservados na última leitura08:13:50Z; sem consulta posterior
ao aviso. Fonte operacional01 e script de revalidação95 preparados/revisados,
ainda não executados. Próximo: manutenção95, troca composta, revalidação das
contas, fundação20/smoke50/aceitação e handoff final. Não retornar banco
pré-identidade nem repetir empresa assistida28. Mac não verificado;02–05 fora.

## Incremento — ciclo34, 2026-11-06

Missão vigente somente Sprint01/handoffMac. PR3 OPEN draft/head59bd4a4 e ambos
checksCI aprovados conferidos; alteração documental herdada preservada. Build95
recontado:24XML/175backend sem falha/erro/skip; NÃO reconstruir. Worker32
preservado,155pares únicos conferidos08:15Z: UI18×5/identidade45/eventos55/
verificação15/cadastro20/recuperação15. Convites restantes em execução. Resultado
global ainda pendente, sem promoção/deploy/merge/STOP.

42imagens95 materializadas com origem/hash:20principais/12complementos/10adicionais.
Formulários públicos inspecionados também em recortes mobile nativos. Coletor33 agora
executado,16links privados conferidos. Revisão independente rastreou sete critérios
aos testes existentes; não aprova gates futuros. Fonte operacional01 limpa e
compatível; dependências existentes ligadas sem instalação/build. Revalidação
de contas preparada, NÃO executada. Preserva empresa adicional28/clone135836/
original16392 bloqueado/baseline449ce3c; não repetir assistido nem retornar banco
pré-identidade. Próximo: terminar matriz/visual, manutenção95, troca composta,
fundação/smokes/aceitação. Mac não verificado;02–05 fora do escopo.
[Evidência34](evidencias/sprint-01-retomada-ciclo-34.md).

## Encerramento — ciclo33, 2026-11-06

Aviso efetivo de orçamento quase esgotado após escrever o coletor somente
leitura; depois somente handoff obrigatório, sem novas verificações.
Sprint01 NÃO concluída. Sem deploy/promoção/merge/STOP/CONCLUSAO.json.

Publicado59bd4a4/PR3 OPEN draft, head/base/corpo relidos. CI01e2724 aprovada
nos dois checks,175backend/160Python no log; CI59 ainda IN_PROGRESS nos dois
checks na última consulta07:45:50Z. Não presumir término posterior.

Build95 aprovado/hash conferido,24XML/175backend sem falha/erro/skip. Comparação
real dos JARs validou composto e recusou modos antigos; nenhum rebuild necessário.
Worker32/MainPID850944/candidato857166 preservado, faseeventos na última
observação.50pares únicos conferidos07:41:56Z; nenhum gate global recolhido.
Não interromper/duplicar nem iniciar manutenção concorrente.

32capturas95 inspecionadas/vinculadas:10principais/12complementos/10adicionais.
Duas imagensdesktop de eventos/exportação inspecionadas depois, notas privadas,
mas vínculo/hash de família ainda pendentes: NÃO incluídas nas32. Relatório
privado escrito; checagem de links bloqueada pelo parser, não executada. Coletor
alternativo foi escrito, NÃO executado antes do aviso; não inventar verificação.

Hml97/UP/PID754824 e OIDs135836/16392 bloqueado/baseline449ce3c preservados
na última verificação07:36:10Z. Fonte operacional01 e fixture95 conferidas;
manutenção/troca novas ainda NÃO iniciadas. STATUS/checkpointJSON privados
identificam fontes, resultados, limites e próximos comandos. Nunca retornar
banco pré-identidade nem repetir empresa assistida28. Este encerramento fica
LOCAL após push59; publicar sem reconstruir. Mac não verificado;02–05 fora
do escopo. Próximo: recolher matriz/CI, completar visual e gates operacionais.

## Incremento — ciclo33, 2026-11-06

Atualização07:42Z: publicado01e2724/PR3 OPEN draft e ambos checksCI aprovados;
log175backend/160Python conferido. Build95 terminou07:24:15Z exit0/gate true,
hashbb07902c10444312a5bdd8c165efce8278d213de0d11f00d4242cddc8237706d.
24XML/175backend zero falha/erro/skip recontados. NÃO reconstruir. Comparação
real97→95 recusou modos anteriores e aceitou composto;95 é igual5cce633 fora
static. Fonte operacional01 limpa/compatível e fixture de manutenção conferidas.
Isso não é troca nativa; manutenção ainda NÃO iniciada.

Matriz32 aprovou UI18×5 e identidade45:50pares únicos com JSONs/hashes/stats/
cobertura reabertos. Worker850944/candidato857166 segue eventos, sem resultado
global.32capturas95 inspecionadas/vinculadas:10principais/12complementos/10
adicionais; matrizmobile em quatro recortes sobrepostos. Limites de componentes/
viewport registrados; revisão integral/aceitação continuam falsas. Hml97/UP,
clone135836/original16392 bloqueado e baseline preservados às07:36Z. Não repetir
seed/manutenção/empresaassistida28. Restante da matriz e gates ainda pendentes.

Escopo somente Sprint01/handoffMac. Git/PR3 OPEN draft/head95d278e e ambos
checksCI aprovados conferidos; cinco documentos herdados preservados. Hml97d75b0
UP/PID754824, rm_test16389 e clone135836/baseline449ce3c conferidos. Build95
preservado; na consulta07:12Z ainda sem resultado final,56 testes completos em
seteXML sem falha/erro/skip. Isso NÃO é gate aprovado.

Worker32 revisado independentemente e iniciado07:08:43Z, MainPID850944, unidade
própria/control-group/limite5h/cleanup90s conferidos. Plano215 exato. Aguarda o
build95 existente; não interromper/duplicar. Matriz ainda NÃO aprovada.

Opt-in composto `login-startup-frontend` implementado no script existente,
preservando modos anteriores e três entradas backend/YAML exato. Dois vermelhos
pertinentes,21focados/160Python aprovados; revisão independente sem bloqueador.
São provas de coordenação/disco/ZIP com serviços simulados, NÃO troca nativa.
Positivo de alteração static ampliado depois da revisão; nenhum código de
produto/backend/toolchain mudou, não exige reconstruir95.

Próximo: recolher build/matriz, comparar JARs reais e concluir revisão visual,
manutenção/troca compatível/smokes/aceitação. Não repetir empresa assistida28
nem retornar banco pré-identidade. Sem deploy/promoção/merge/STOP; Mac não
verificado,02–05 fora do escopo. [Evidência33](evidencias/sprint-01-retomada-ciclo-33.md).

## Encerramento — ciclo32, 2026-11-06

Aviso efetivo de orçamento quase esgotado recebido após preparar o worker32;
depois somente escritas obrigatórias de handoff, sem novas verificações.
Sprint01 NÃO concluída. Sem deploy, promoção, merge, STOP ou CONCLUSAO.json.

Publicado95d278e/PR3 OPEN draft/base main; remoto/head/corpo relidos. Ambos
checksCI aprovados; log confirma175backend sem falha/erro/skip e158Python.
Matriz31 recolhida às06:54Z:215pares únicos, dez parcelas, todos JSONs/hashes/
estatísticas/coberturas conferidos; worker encerrado e candidato recolhido.
Build anterior5cce633 recontado:24XML/175backend sem falha/erro/skip. Não repetir.

Build único95d278e lançado depois de conferir término/candidato/locks/banco/CI,
em checkout imutável e unidade independente. Última consulta06:55:42Z:
MainPID846026/active, sem result.json; probes em execução. NÃO interromper nem
reconstruir. O novo Angular ainda não possui gate nativo/E2E consolidado.
Worker32 finito foi ESCRITO, mas NÃO iniciado antes do aviso; não existe
aprovação futura. Script/caminhos/limites propostos estão no STATUS privado.

Registro visual privado32:56imagens,26principais/20complementos/10adicionais,
origens/hashes conferidos. São capturas do JAR31; layouts inspecionados com
limites de componente/viewport, sem aprovar a lacuna semântica corrigida no
Angular posterior. Registro mantém aceitação falsa e bloqueios explícitos.

Hml97d75b0 UP/PID754824 e baseline449ce3c preservados na última verificação;
originalOID16392 bloqueado/zero conexões, clone135836 e rm_test16389 conferidos.
Dev também conferido via conexão efetiva. Nenhuma releitura após o aviso.
Modo login-startup existente NÃO aceita mudança simultânea de frontend;
caminho composto ainda precisa de implementação/revisão/teste antes da troca.
Terceira revisão recusada pelo limite2/2; não houve alteração dessa guarda.
Nunca retornar banco pré-identidade nem repetir empresa assistida28.

Próximo: recolher build95 sem repetir; revisar/iniciar o worker32 preparado
quando gates permitirem, executar matriz do novo artefato e concluir operação
compatível/manutenção/smokes/aceitação. Documentos finais permanecem LOCAIS após
o push95; corpoPR remoto ainda registra snapshot anterior ao término31.
Mac não verificado;02–05 fora do escopo. O fim desta chamada não encerra a missão.

## Incremento — ciclo32, 2026-11-06

Escopo somente Sprint01/handoff Mac. Git/PR3 OPEN draft/head b5448c7 e ambos
checks CI aprovados conferidos. Quatro documentos herdados preservados.
Worker31 não foi interrompido nem duplicado; às06:40Z, sete parcelas aprovadas,
plataforma em execução, resultado global ainda pendente. JAR5cce633 preservado.

Revisão independente encontrou erro sem associação ao campo. Vermelhos reais
em componentes Angular com transporte fictício; correção abrange quatro códigos
públicos e quatro reautenticações. Usa HTTP422/código do contrato, não mensagem;
rede/quota/5xx não invalidam campos e login continua neutro. Probes nos três
motores, typecheck/regressões/scanner aprovados. Comando agregado expirou300s
no último probe WebKit; somente esse probe foi reexecutado e passou. Não chamar
a execução interrompida de aprovada nem probes de E2E.

Segunda revisão independente sem bloqueador estático; limites de cobertura
registrados. UI04/UI11/UI14/UI19/UI21/UI26/UI29 ampliados, execução pendente.
Angular alterado exige novo build; a matriz31 não o aprova. Recolher trabalhador
antes de build único consolidado, sem fazer manutenção/troca intermediária.
Hml97d75b0 UP/PID754824, clone135836 e baseline449ce3c conferidos às06:40Z;
rm_test16389 ocupado pelo candidato, sem manutenção pendente. Sem deploy/merge.
[Evidência32](evidencias/sprint-01-retomada-ciclo-32.md). Sprint01 NÃO concluída.

## Encerramento — ciclo31, 2026-11-06

Aviso efetivo de orçamento quase esgotado após consulta06:08:23Z; depois
somente escritas obrigatórias de handoff. Sprint01 NÃO concluída. Sem deploy,
promoção, merge, STOP ou CONCLUSAO.json. Publicadob5448c7/PR3 OPEN draft e
ambos checksCI aprovados/relidos; log175backend/158Python conferido.

Worker31 preservado/MainPID815130, candidato815189. Última consulta06:08:23Z:
faseeventos,50pares únicos consolidados (UI18×5 e identidade45), sem resultado
global observado. Não interromper/duplicar nem lançar manutenção/build concorrente.
Build5cce633, ensaiofrio4 e visual32 não devem ser repetidos sem causa concreta.
Quatro imagens adicionais de eventos/exportação inspecionadas; notas privadas
salvas, vínculo ao resultado da família ainda pendente. Não contá-las como gate.

Preflight real somente leitura recusou ensaio de manutenção do JAR97 para o
novo backend; unidade/runtime/journals/baseline ficaram inalterados. Operação
binária nova permanece NÃO executada. Fonte operacional imutávelb5448c7 e
fixturecompatível prontas; comandos/fontes no STATUS/checkpoint privados.

Hml97d75b0 UP/PID754824 e OIDs preservados na última verificação anterior ao
aviso, sem nova consulta posterior. Documentos finais deSprint01/cobertura/
evidência31/checkpoint permanecem LOCAIS apósb5448c7; preservar/publicar sem
rebuild. CorpoPR remoto ainda precede correçãoCI/resultados posteriores; texto
privado atualizado preparado, NÃO reenviado. Mac não verificado;02–05 fora
do escopo. Próximo: recolher matriz31 e visual, depois manutenção/troca/smokes/
aceitação do novo JAR conforme gates, nunca restaurar banco pré-identidade.

## Incremento — ciclo31, 2026-11-06

Atualização05:58Z: publicado b5448c7/PR3 OPEN draft, ambos checksCI aprovados;
log confirma175backend sem falha/erro/skip e158Python. Checkout operacional
imutável b5448c7 compatível com JAR5cce633 conferido, sem rebuild. Fixtureexistente
de manutenção tem mesmas três contas/chaves/TLS do novo runtime, conferidos sem
imprimir segredos; ensaio NÃO iniciado enquanto matriz está ativa.

Worker31 consolidou50pares únicos (UI18×5+identidade45), JSON/hash/cobertura
reabertos; faseeventos.32PNGinspecionados e materializados:10principais,
12complementos e10adicionais. Matrizmobile revista em quatro recortes sobrepostos;
limitesdecomponentes e nome longo noinput explicitados. Demais famílias/visual
continuam pendentes; não somar diagnóstico frio à contagem integrada.

Atualização05:48Z: d0150b8 publicado/PR3 OPEN draft e corpo relidos. CI falhou
nos dois checks por fixture de ensaio sem0600 sobumask022. Reproduzido localmente
com Python3.12; corrigida permissão da fixture,158testes passaram sem relaxar
guardas. Publicação/CI corretivas ainda pendentes neste registro. Worker31
aprovou UI18×5 e segue identidade;14capturas de convites inspecionadas. Não é
gate global nem novo deploy.

Escopo SOMENTE Sprint01 e handoffMac; PR3 aberto, sem merge/produção/02–05.
Git/CI5cce633, hml97d75b0 UP/PID754824 e OIDs16389/135836/16392 conferidos;
original hml bloqueado/zero conexões. Três documentos locais30 preservados.
Build único5cce633 recontado:24XML/175backend, zero falha/erro/skip; gate/hash
conferidos. Nenhuma reconstrução.

Worker frio30 terminou05:36:19Z, quatro aprovações Firefox/WebKit/Firefox/WebKit,
zero retry/skip/flaky. JSONs/hashes/JFR relidos; unidade inactive/MainPID0,
hml antes/depois idêntica. HQL observada no startup; primeiro login entre3414
e5681ms no navegador. Evidência fundamenta a correção do custo HQL frio, não
uma garantia global de desempenho nem explicação de toda latência histórica27.

Opt-in `login-startup` implementado na operação existente de troca binária,
limitado às três entradas revisadas do JAR, sem liberar deploy Java genérico.
Default frontend preservado; chain conserva journal e retorna binário anterior
imediato no MESMO clone. Revisão independente encontrou janela sem journal:
dois negativos reproduzidos; guarda passa a recusar continuação com histórico/
preparação órfãos.19focados/158Python passaram, comparação dos JARs reais passou.
São testes de coordenação, NÃO troca nativa executada.

Worker finito31 iniciado05:39:49Z, unidade própria/control-group/limite4h informado.
Plano215pares conferido contra specs; fonte imutável do job5cce633. Sem deploy,
promoção ou build. Última fase observada:prontidão, candidatoPID815189, sem
resultado E2E consolidado. Não duplicar/interromper. Recolher resultado, revisar
capturas; manutenção/troca/smokes/aceitação do novo artefato continuam pendentes.
[Evidência31](evidencias/sprint-01-retomada-ciclo-31.md). Sprint01 NÃO concluída.

## Encerramento — ciclo 30, 2026-11-06

Aviso efetivo de orçamento quase esgotado recebido após consulta05:21:20Z;
depois somente escritas obrigatórias de handoff. Sprint01 NÃO concluída.
Publicado5cce633/PR3 OPEN draft, ambos checksCI aprovados e corpo relido.
Documentação posterior permanece LOCAL; preservar sem atribuir CI a futuroSHA.

Build único5cce633 terminou05:21:11.830724Z, exit0/release_gate=true,
hash2db5ed4a9c167a7f356da21b792a602e84d160435b18a7e44e4134ab9d0933d6.
Recibo real recolhido; XMLs completos ainda não recontados após término.
Última contagem parcial anterior:19XML/144testes sem falha/erro/skip;
175backend é a contagem CI confirmada, não reconsolidação local presumida.
NÃO reconstruir o artefato por estas mudanças documentais.

Worker finito30 preservado/MainPID795983; após o build iniciou primeiro
candidatoPID803519, fase cycle30-cold-1-prontidao às05:21:20Z. Ainda nenhum
resultado UI18 observado. Não interromper nem duplicar suíte/manutenção/build.
STATUS/checkpoint privados contêm caminhos, plano de quatro partidas e limites.
Recolher resultado e analisar primeiro login/JFR antes de afirmar resolução.

Hml97d75b0 UP/PID754824 e originalOID16392 bloqueado/zero conexões na última
conferência anterior; sem nova verificação após aviso. Baseline449ce3c
preservado. Sem deploy, promoção, merge, STOP ou CONCLUSAO.json;02–05 fora
do escopo, Macnãoverificado. Upgrade de backend no clone atual permanece
pendente: a troca restrita de frontend não é elegível, não contornar guardas.

## Incremento — ciclo 30, 2026-11-06

Retomada conferiu PR3 OPEN/draft/heada94e475 e ambos checksCI aprovados;
três documentos locais29 preservados. Hml97d75b0 UP/PID754824, rm_test16389 e
clonehml135836 ativos. Sem trabalhador herdado em execução, sem rejeição de
conclusão encontrada. Nenhum build/manutenção/seed antigo repetido.

Análise independente do JFR29b calibrado confirmou inicialização HQL antes de
BCrypt. Correção mínima transforma a consulta de usuário em named query
validada no startup, sem SQL empresarial/aquecimento por login. Teste novo
reproduziu interpretação ausente no cache; depois passou, junto aos dez casos
IdentidadeTest:11testes, zero falha/erro/skip. Não altera segurança/timeout.

[Evidência30](evidencias/sprint-01-retomada-ciclo-30.md) distingue antecipação
HQL comprovada de desempenho frio ainda pendente. Revisão/build novo e ensaio
UI18 finito ainda necessários; matriz/manutenção anteriores não aprovam
automaticamente produto alterado. Sprint01 aberta, sem promoção/merge/STOP.
Missão SOMENTE Sprint01 e handoffMac;02–05 fora desta execução.

Atualização05:13Z: publicado5cce633 e PR3 OPEN/draft/base main/head/corpo relidos.
Ambos checksCI passaram; log confirma175backend/152Python, zero falha/erro/skip
no backend. Build nativo único permanece ativo, sem gate final;88testes em13XML
completos na consulta, NÃO total aprovado. Worker finito aguarda esse build e
fará quatro partidas frias Firefox/WebKit/Firefox/WebKit sem login prévio.
Limites informados:45min de espera +30min de ensaio, unidade80min/control-group.
Reentrada recusada, claim/progresso preservados. Não duplicar nem interromper.
JAR anterior teve build de1471,578s; o novo ainda não concluiu na consulta.
Hml97/UP/PID754824 e originalOID16392 bloqueado/zero conexões reconferidos;
rm_dev_app também conferido emrm_dev/loopback55432. A troca restrita de frontend
NÃO aceita backend diferente; preservar dados e guardas, sem deploy improvisado.

## Encerramento — ciclo 29, 2026-11-06

Aviso efetivo de orçamento quase esgotado após registrar diagnóstico29b;
depois somente escritas obrigatórias de handoff. Missão NÃO concluída.
Publicadoa94e475/PR3 OPEN draft, ambos checksCI aprovados e corpo relidos.
Atualizações finais neste checkpoint, handoffMac e evidência29 permanecem
LOCAIS posteriores ao push; preservar/publicar. CorpoPR ainda é anterior à
falha29b e precisa de atualização. Não transferir CI para futuroSHA.

Diagnóstico29b terminou com falhaFirefox/aprovaçãoWebKit; unidadefailed/MainPID0,
candidato recolhido, hml97d75b0 UP/PID754824 e baseline449ce3c preservados no
último estado observado. Não houve verificação após o aviso. STATUS/checkpoint
privados identificam resultados, perfilJFRcalibrado, análise antiga invalidada
e próximo foco no primeiro login/custo de inicialização. Sem promoção, merge,
STOP ou CONCLUSAO.json;02–05 fora desta execução. Mac não verificado.

## Incremento — ciclo 29, 2026-11-06

Atualização04:30Z: publicadoa94e475 e PR3 OPEN/draft/base main/corpo relidos;
ambos checksCI aprovados.19links do relatório28 e recibos/hash/cobertura20+50
conferidos. Sonda isolada reproduziu derivaJFR e zerou desvio ao desabilitar
UseFastUnorderedTimeStamps somente naquela JVM. Não alterou hml/CPU global.

Diagnóstico29b posterior terminou04:26:54Z, com uma falhaFirefox e uma aprovação
WebKit, zero skip/retry/flaky. MainPID0/candidato recolhido; hml antes/depois
idêntica. Navegador abortou primeiro login em10009ms; servidor só terminou200
em12547ms. JFR corrigido contém inicialização/parser/validação antes de BCrypt,
cuja primeira amostra é cerca de8244ms após envio. Não converter amostras em
tempo exclusivo nem imputar toda a falha27 a esse resultado. Próximo foco:
primeira autenticação em processo novo, custo de inicialização de validação/
consultas e prontidão real; não aquecer só a fixture, reduzir BCrypt ou ampliar
timeout cegamente. Nenhuma nova mudança Java/Angular/build necessária foi
presumida. Falha preservada; gate continua falso, nenhum STOP/promoção/merge.

Escopo vigente relido: SOMENTE Sprint01 e passagem para Codex/Mac. Sprints02–05
fora desta execução. PR3 permanece aberto; merge/integração em main pelo
proprietário após gates. Esta delimitação substitui instruções históricas abaixo
que indicavam avançar automaticamente ou mesclar. Nenhum STOP/CONCLUSAO.json.

Git/PR3/head290d60e e CI aprovados conferidos na retomada; três documentos locais
herdados preservados. Hml97d75b0/hash34e207ff/UP/PID754824, baseline449ce3c e
OIDs135836/16392 preservados; rm_test16389 ativo. Nenhum build/seed/manutenção/
deploy repetido.23XML/174backend, zero falha/erro/skip recontados no job existente.

Correção real no consolidador: manifesto com achados abertos, autorização falsa
ou campos ausentes/malformados agora é recusado antes do artefato/runtime. Sete
vermelhos pertinentes;14focados e152regressões Python aprovados. Preflight real
do promotor coberto sem escritas. Bundle28real recusado. Revisão independente
sem bloqueador na guarda; nenhum baseline promovido nem flag liberada.

Diagnóstico UI18×Firefox/WebKit no MESMO JAR/fonte d1dc30b terminou04:00:36Z:
dois aprovados sem skip/retry/flaky,71733/62925ms. Hml antes/depois idêntica;
worker/candidato recolhidos e unidade inactive/MainPID0. Isso NÃO demonstra
correção da instabilidade27; matriz285não foi inflada com esses dois retestes.

Instrumentação obteve temposHTTP,152amostrasPG sem bloqueador observado eJFR
seletivo. Correlação absolutaJFR/HTTP INVALIDADA: timestampsJFR posteriores ao
término real do processo. Não usar a primeira tabela por requisição nem seu
corte temporal. Agregado revisado usa gravação inteira; contagens não são duração
de BCrypt/porcentagemCPU. Decomposição monotônica interna dos traces27/29 mostra
esperas no cliqueEntrar/navegação inicial além da latênciaHTTP. Causa ainda aberta;
não reduzir BCrypt, aumentar timeout, alterar CPU global ou repetir até verde.

[Evidência29](evidencias/sprint-01-retomada-ciclo-29.md) e
[handoff Mac em preparação](27_HANDOFF_CODEX_MAC.md) detalham código/artefato,
funcionalidades, testes e bloqueios. Setup Mac NÃO executado/verificado.
Próximo: medir custo por requisição/espera da carga inicial com relógio coerente,
corrigir causa demonstrada e validar regressões afetadas; só então aceitação e
sete critériosSprint01. Não repetir build97/manutenção/assistido/smokes28.
Resultado de publicação deste incremento deve ser relido no PR, não presumido.

## Encerramento — ciclo 28, 2026-11-06

Aviso efetivo de orçamento quase esgotado após tentativa bloqueada de conferir
links do relatório privado; depois somente handoff obrigatório. Missão NÃO
concluída. Nenhum merge/promoção/CONCLUSAO.json. Nenhum trabalhador interrompido
nem build repetido. Houve manutenção, troca restrita e provisionamento hml reais.

Head publicado290d60e/PR3 OPEN draft/base main e ambos checks CI aprovados
relidos. CorpoPR ainda é snapshot anterior ao fim do smoke; atualizar sem rebuild.
Documentos finais da Sprint01, evidência28 e este checkpoint permanecem LOCAIS
posteriores ao push. Preservar. Relatório privado foi escrito, mas sua checagem
de links foi bloqueada e não executou; não presumir validação posterior ao aviso.

Runtime97d75b0/hash34e207ff/UP/PID754824 e OIDs conferidos na consolidação03:40:56Z.
Baseline449ce3c e originalhml16392 bloqueado preservados; clone135836 ativo.
Manutenção97 passou, assistido passou com empresa adicional real fictícia,
fundação20 e smoke50 passaram. Consolidação285pares únicos mantém gatefalse:
instabilidadeUI18/ciclo27 NÃO resolvida apesar de reteste5verde. Não executar
aceitação ignorando o achado no bundleBLOCKED. Dez viewports mobile adicionais
inspecionados com limites, sem alegar páginas inteiras.

STATUS e checkpointJSON privados registram fontes, hashes, recibos, unidades,
nova fixture ampliada e comandos. Não repetir build/manutenção/seed/matrizes já
aprovados. Próximo: reconciliar estado, conferir arquivos finais, diagnosticar
instabilidade com traces/latência/carga antes de aceitar/mesclarSprint01. Não
ampliar timeout cegamente nem alterar CPU/serviços globais.02–05 não iniciadas.

## Retomada — ciclo 28, 2026-11-06

Atualização 03:41Z: smoke hml terminou às 03:37:46Z, com 50 aprovações e zero
falha/skip/retry/flaky. Recibos, hashes, fontes, OIDs e cobertura reabertos:
285 combinações únicas do mesmo JAR (215 mutantes + 20 fundação + 50 smoke).
Consolidação privada mantém `release_gate=false` e `sprint_complete=false`:
instabilidade27 continua aberta. CLI de aceitação NÃO executado; não promover
o bundle marcado BLOCKED só porque sua cobertura é consistente.

Dez viewports mobile do smoke e cartão do provisionamento hml inspecionados,
com limites explícitos; não são páginas inteiras. Probe API complementar confirmou
ID exato do operador SaaS, projeção, logout e JWT anterior negado. A primeira
execução desse probe falhou ao montar o recibo por chave repetida; corrigida e
reexecutada com sucesso, sem mudança de produto ou cadastro.

Publicado290d60e e PR3 OPEN/draft/base main/head/corpo relidos. Ambos checks CI
passaram. Manutenção, troca, reteste, fundação e assistido estão encerrados;
smoke também inactive/MainPID0. Hml97d75b0 UP/PID754824, baseline449ce3c e
OIDs preservados. Há uma nova empresa fictícia do ensaio; usar a fixture ampliada,
nunca repetir seed nem retornar ao banco anterior à criação das contas.
Sem merge/promoção/CONCLUSAO.json; Sprint01 aberta,02–05 não iniciadas.

Atualização03:29Z: ensaio assistido hml passou de verdade às03:27:45Z: UI202,
CLI/ativação, read-backCONCLUIDO, replay/conflito, reconciliação sem executar
Java novamente, login/unidade única/negativos do novo tenant. SQL posterior
confirmou solicitação/empresa/domínio. Unidade inactive/MainPID0/cgroup ausente,
locks livres e hashes da fixture/baseline conferidos; captura mobile inspecionada.
Não repetir seed/ensaio concluído. Smoke50 está em execução no mesmo97 com
fixture ampliada. [Evidência28](evidencias/sprint-01-retomada-ciclo-28.md).

Atualização03:26Z: UI18×5 passou sem skip/retry/flaky; JSON/hash/cobertura
relidos. Instabilidade27 permanece explicitamente não resolvida, não apagada.
Inspeção dos14PNG novos materializada com26principais/20complementos e215pares
únicos do MESMO JAR, substituindo somente UI18 antigo. Gate de release continua
false; não confundir revisão visual com fechamento da instabilidade.

Troca restrita concluída03:22:15Z: hml agora serve97d75b0/hash34e207ff,
UP/PID754824, com OIDs135836/16392 e baseline449ce3c preservados. Nove contas
empresariais revalidadas via login/me/logout, fixture nova privada ligada ao97.
Fundação hml passou20combinações/5projetos às03:25Z; resultados/hash/OIDs relidos.
Ensaio assistido iniciou em unidade própria/control-group, sem --resume e com
estado novo. Revisão independente apontou limites de timeout/fixture/retomada:
mitigação desta execução é conferir unidade/cgroup após saída, hash da fixture
contra recibo API antes/depois e recusar repetição sem reconciliação. Ainda sem
resultado observado. Smoke50 e aceitação continuam pendentes; nenhum merge.

Git/PR3 OPEN draft/head85a724e e ambos checksCI aprovados conferidos; alteração
local de encerramento27 preservada. Worker27 terminou com três aprovações e
duas falhas UI18, sem skip/retry/flaky. Firefox enviou reautenticação, abortada
perto do limite HTTP de dez segundos; WebKit esgotou o orçamento global antes
do segundo login. Revisão independente dos traces não identificou submit/blur
perdido. Contenção externa é hipótese, não causa comprovada; não ampliar timeout
nem reconstruir. Capturas de cadastro Chromium enquadram o perfil corrigido,
mas isso não aprova o reteste inteiro.

Ensaio de manutenção97 REAL terminou03:12:23Z, aprovado/exit0:3997tabelas,
33588linhas, clone equivalente, migrador Java0, três partidas nativas, contas e
negativos por fase, falha SQL injetada após DDL confirmado e retorno integral.
OIDoriginal16389 retornado/ativo; candidato197994 preservado/bloqueado. Unidade
encerrada/MainPID0 e OIDs relidos. Hml3cd4eeb UP/PID399982 não mudou; baseline
449ce3c preservado. NÃO repetir este ensaio/build sem necessidade demonstrada.

Worker28 finito executa somente UI18×5 no MESMO JAR/fonte d1dc30b, com diagnóstico
HTTP sem corpos/cabeçalhos e vmstat privado. Limite25min informado antes do início;
não é outro coordenador. Ainda sem resultado consolidado neste registro. Recolher
antes de troca/suíte; preservar a falha27 e não chamar retry de correção.
Troca hml/assistido/smokes/aceitação ainda pendentes; Sprint01 aberta,02–05 não
iniciadas. Nenhum merge/promoção/CONCLUSAO.json.

## Encerramento — ciclo 27, 2026-11-05 local

Aviso efetivo de orçamento quase esgotado recebido após consulta 02:54:33Z;
depois somente handoff obrigatório. Missão NÃO concluída. Nenhum merge, deploy,
promoção ou CONCLUSAO.json; trabalhadores preservados, sem duplicação de build.

Publicado 85a724e731b8e64e0a5b1a033aed25183d60b29a; remoto/PR3 OPEN draft/base
main relidos. Ambos checks CI passaram e corpo remoto foi atualizado/conferido.
Mudanças documentais alinham contratos existentes, sem alterar produto ou gates.
Scanner de 313 arquivos, links, âncora nova e diff passaram. AGENTS bloqueado
pelo executor; não contornado. Este handoff posterior fica local.

Worker26 terminou 02:50:34Z: 215 pares únicos aprovados em 13 parcelas, todos
JSONs/hashes/estatísticas/coberturas reabertos. Unidade inactive/MainPID0.
Build97d75b0 e fonte de aplicação compatível preservados; NÃO reconstruir.
Worker27/MainPID733810 iniciou reteste SOMENTE UI18×5 em fonte imutável d1dc30b,
no mesmo JAR. Às 02:54:33Z estava em convites-foco, sem resultado final observado.
Recolher antes de outra suíte/manutenção; não inferir aprovação posterior.

Registro visual materializado contém 52 imagens com origem/hash conferidos:
26 principais, 20 complementos e seis adicionais de vínculos. Um complemento
desktop de convites permanece reprovado até reteste/inspeção. Todas as demais
notas registram o escopo efetivamente visto, sem alegar páginas inteiras quando
há somente componente. Materializador privado27 preparado, NÃO executado;
notas do novo UI18 ainda ausentes. Não chamar contagem de aprovação global.

Manutenção do JAR97 NÃO iniciada antes do aviso. Após recolher UI18, executar o
script existente em unidade independente, sem timeout externo que corte cleanup;
ensaio histórico durou cerca de sete a oito minutos. Depois troca restrita,
assistido, smokes e aceitação continuam pendentes. Hml3cd4eeb UP/PID399982
verificada no encerramento26 às 02:50:34Z; baseline449ce3c/OIDs preservados.
Nenhuma nova verificação após o aviso. STATUS/checkpoint privados identificam
fontes, unidades, resultados e próximo comando. Sprint01 aberta;02–05 não iniciadas.

## Retomada — ciclo27, 2026-11-05 local

[Evidência e limites](evidencias/sprint-01-retomada-ciclo-27.md).
Atualização 02:31Z: 150 pares únicos aprovados e conferidos; recuperação em
execução. Registro visual materializado: 48 imagens, 22 principais; complemento
desktop de convites permanece reprovado até reteste. Manutenção/troca pendentes.
Recusa de reentrada do worker27 exercitada sem alterar claim/progresso. Fontes
canônicas corrigem estados históricos contraditórios, sem mudar gates ou produto.

Git/PR3 OPEN draft/head d1dc30b conferidos; os dois checks CI passaram.
Hml3cd4eeb UP/PID399982, baseline449ce3c e OIDs preservados; dev/test/hml
relidos em loopback com roles distintos. Build97d75b0/hash/fonte e23XML/174backend
sem falha/erro/skip conferidos; NÃO reconstruir por alterações de teste/docs.

Worker26 preservado:70pares únicos aprovados, relatórios/hashes/cobertura
reabertos (25focos+45identidade). Eventos e demais famílias ainda em execução.
Worker27 finito aguarda26 e executará SOMENTE UI18×5 no mesmo JAR, em fonte
imutáveld1dc30b. Claim exclusivo, locks e limite4h conferidos; não é coordenador
nem faz deploy/build/merge. Substituir parcela antiga, não somar duplicatas.

Duas revisões independentes somente leitura não identificaram bloqueador novo
nos scripts operacionais/reteste. Não aprovam execução futura. Registro visual
herdado materializado:42imagens,16principais; complemento desktop de convites
continua reprovado até reteste/inspeção. Dois componentes de eventos foram
inspecionados neste ciclo, ainda sem vínculo ao recibo final da família.
Manutenção/troca/assistido/smokes/aceitação e revisão restante pendentes.
Sprint01 aberta;02–05 não iniciadas. AGENTS bloqueado pelo executor, sem contorno.

## Encerramento — ciclo26, 2026-11-05 local

Aviso efetivo de orçamento quase esgotado recebido após gravar as notas visuais
de identidade; depois somente handoff obrigatório. Missão NÃO concluída.
Nenhum merge/deploy/promoção/CONCLUSAO.json, nenhum worker interrompido/duplicado.

Publicado d1dc30bff06932ef9421793e02a4e36c21ac3798; remoto/PR3 OPEN/draft/base main
relidos. CI7c8982f passou nos dois checks após UMA reexecução do download Ubuntu
lento/cancelado. Ambos checks do d1dc30b ainda IN_PROGRESS na última consulta
02:03:11Z; não presumir aprovação posterior. Ajuste de enquadramento UI18 passou
typecheck, mas reexecução ainda pendente; não altera produto nem exige rebuild.

Build97d75b0 aprovado/hash conferido,23XML/174backend sem falha/erro/skip; fonte
7c8982f compatível e 378 entradas não-static iguais ao JARhml. NÃO reconstruir.
Worker26/MainPID712879, candidato716860, fonte imutável7c8982f preservados.
25 pares focados aprovados, JSON/hash/cobertura reabertos; identidade permanece
em execução na última consulta, sem resultado global aprovado. Recolher antes de
outra suíte/manutenção. Após término, repetir SOMENTE UI18×5 com enquadramento
d1dc30b no mesmo JAR e substituir essa parcela, sem somar duplicatas.

Registro visual privado materializado tem34 imagens com hash/origem conferidos:
oito principais, vinte complementos e seis adicionais de vínculos. Um complemento
desktop de convites está REPROVADO por enquadramento. Oito notas posteriores de
login/acessos/equipe/unidades foram gravadas após inspeção, mas ainda aguardam
vínculo ao relatório final de identidade; não presumir cobertura futura. Restante
da revisão/matriz, manutenção/troca/assistido/smokes/aceitação continuam pendentes.
Hml3cd4eeb UP/PID399982 e baseline449ce3c preservados na última verificação;
nenhuma releitura após aviso. STATUS/checkpoint privados registram fontes,
processos, resultados e próximo comando. Sprint01 aberta;02–05 não iniciadas.
Este handoff público fica local após o último push. AGENTS bloqueado, sem contorno.

## Retomada — ciclo26, 2026-11-05 local

Atualização01:59Z:25 pares focados passaram sem falha/skip/flaky/retry; restante
da matriz em execução no worker26. Exportação corrigida inspecionada mobile/
desktop, sem sucesso antigo. Revisão dos complementos encontrou perfil cortado
apenas no enquadramento desktop de convites. Teste passa a centralizar o campo
antes da captura; typecheck aprovado, reexecuçãoUI18×5 ainda pendente. Não altera
produto/artefato e NÃO exige rebuild nem repetir outras famílias; preservar worker
atual e substituir somente a parcelaUI18 na consolidação depois do reteste.
CI7c8982f: um check passou; outro foi cancelado durante download lento de pacotes
Ubuntu, antes de backend. Log preservado e UMA reexecução limitada iniciada;
resultado novo ainda não observado neste registro. Não aumentar timeout nem
relaxar gates para esconder falha externa.

Atualização01:45Z: build único97d75b0 aprovado,23XML/174backend sem falha/erro/
skip, gate/hash conferidos e unidade encerrada. Artefato34e207ff6f877d050ef2c9c485c6fb7ff32a2297abb8f2834cf852286ce91f47.
As378 entradas fora de static são idênticas ao JARhml3cd4eeb. Fonte7c8982f
compatível sem reconstrução; PR3 OPEN/draft/head/corpo relidos. Worker26 ativo,
preparando candidato/E2E; ainda sem resultado de foco. Reentrada recusada antes
de trabalho/progresso preservado; KillMode control-group e limite4h conferidos.
Hml3cd4eeb UP/PID399982 preservada. Não confundir build aprovado com E2E/visual.

Worker24 terminou em 2026-11-06T01:19:12Z:215 pares únicos aprovados, todos os
JSON/hashes/contagens reabertos. A reprovação visual da exportação permanece;
não promover6cd8a86 nem transferir sua matriz. PR3/head97d75b0 OPEN/draft e ambos
checksCI aprovados. Hml3cd4eeb UP/PID399982; bancos/roles/OIDs segregados conferidos.
Build único97d75b0 iniciado em fonte privada limpa, sem descartar checkpoint
local. Unidade independente/locks/resultado privado; não repetir durante execução.

Revisão independente encontrou ação Criar convite fora das capturas e complementos
sem vínculo obrigatório no consolidador. Captura adicional incluída; seis negativos
reproduziram ausência de validação. Ajuste no consolidador existente exige nomes,
notas, hashes e origem dos complementos de convites/plataforma.149 testes Python,
typecheck e scanner passaram. Não é aprovação visual/E2E. Alterações somente em
testes/scripts/docs não exigem reconstruir o JAR em execução. Novo E2E deve usar
fonte imutável posterior, primeiro focosUI42/UI35/UI18/UI24/UI26, depois restante
sem duplicatas. Manutenção/troca/assistido/smokes/aceitação permanecem pendentes.
Segunda revisão reproduziu origem falsa por segmento `..` em caminhos privados.
Negativos de arquivo/diretório falharam antes da correção; a guarda comum passa a
recusar esses caminhos, sem normalizá-los silenciosamente. Regressão final:150
testes Python aprovados, scanner e diff limpos. Plano do worker conferido por
AST contra specs/filtros:25 focos+190 restantes,215 pares únicos. AGENTS novamente
bloqueado pelo executor, sem contorno. Sprint01 aberta;02–05 não
iniciadas. Nenhum merge/deploy/promoção ou CONCLUSAO.json.

## Encerramento — ciclo25, 2026-11-05 local

Aviso efetivo de orçamento quase esgotado recebido após consulta01:16:12Z;
depois somente handoff obrigatório. Missão NÃO concluída. Sem merge, deploy,
promoção ou CONCLUSAO.json; nenhum worker interrompido/duplicado.

Head97d75b09b5b783b18104812cf67fb2e18afdf76a publicado e relido no PR3 OPEN
draft/base main. CI6f623bd aprovada nos dois checks,174backend/147Python no log.
No97d75b0, um check passou e outro ainda executava na última consulta; não
presumir aprovação posterior. Correção de exportação tem teste vermelho/verde
e probe Angular real nos três motores com API FICTÍCIA. Alterações posteriores
de capturas UI18/UI24/UI26 passaram typecheck, mas E2E novo segue pendente.

Worker24/MainPID678986 preservado com candidato683930: última fase01:16Z é
provisionamento,12parcelas registradas e nenhum resultado final observado.
Até01:10Z,185pares únicos tiveram relatórios/hashes/cobertura reabertos; a
parcela posterior de estado comercial registrou15aprovações, ainda sem releitura
independente do JSON neste encerramento. Não lançar suíte/build concorrente.

Revisão visual REPROVOU sucesso antigo na exportação do6cd8a86; a correção está
no código posterior. Não promover esse candidato nem transferir sua matriz ao
novo Angular. Restantes inspeções foram parciais, com recortes e limites privados.
Nenhum build novo foi iniciado. Próximo: recolher24, conferir CI/head e iniciar
UM build durável do97d75b0 consolidado quando candidato/locks estiverem livres;
validar focosUI42/UI35/UI18/UI24/UI26 e regressão do novo JAR. Manutenção/troca/
assistido/smokes/aceitação permanecem pendentes. Hml3cd4eeb UP/PID399982 na última
verificação, baseline449ce3c preservado. Sprint01 aberta;02–05 não iniciadas.
STATUS e checkpoint privados registram caminhos e comandos. Este handoff fica
local após o push. AGENTS protegido pelo executor, sem contorno.

## Incremento — ciclo25, 2026-11-05 local

Atualização01:10Z:6f623bd publicado, PR3/head/corpo relidos, ambos checksCI
aprovados;174backend/147Python no log conferido. Probe Angular corrigido passou
nos três motores com API FICTÍCIA, sem substituir E2E. Worker24 consolidou185pares
únicos no6cd8a86; estado comercial/provisionamento ainda em execução. Capturas
de convites/SaaS revisadas parcialmente; testes passam a registrar controles e
resultado em imagens delimitadas, sem remover assertivas. Novo build ainda não
iniciado; aguardar encerramento do worker/candidato/locks e usar fonte consolidada.

Retomada conferiu Git/PR3 draft/CI5d9dbf8, hml3cd4eeb UP e bancos exclusivos.
Worker24 preservado, sem reconstrução/interrupção:65pares únicos aprovados
(20focos+45identidade), resultados/hashes/cobertura reabertos. Eventos e demais
famílias ainda em execução; não inferir resultado global. Origem das14entradas
visuais herdadas conferida. Baseline449ce3c e OIDs hml preservados.

Revisão visual encontrou sucesso antigo após segunda exportação falha; capturas
UI42 mobile/desktop REPROVADAS. Vermelho de lógica reproduzido; correção mínima
dos estados pendente/falha, seis testes de exportação e quatro eventos verdes,
typecheck passou. Revisão independente sem bloqueador. UI42 ampliado com
recuperação real do download; execução nova ainda pendente. UI35 registra vínculo/
ajuda e cartão recolhido em vez de screenshot32050px, mantendo assertivas.

Correção Angular exige novo artefato; não promover6cd8a86 nem transferir sua matriz.
Recolher worker24 e terminar inspeções antes do build consolidado. Manutenção/
troca/assistido/smokes/aceitação continuam pendentes. Sem merge/deploy; Sprint01
aberta,02–05 não iniciadas. AGENTS bloqueado pelo executor, sem contorno.
[Evidências e limites](evidencias/sprint-01-retomada-ciclo-25.md).

## Encerramento — ciclo24, 2026-11-05 local

Aviso efetivo de orçamento quase esgotado após gravar revisões visuais; depois
somente handoff obrigatório. Missão NÃO concluída. Head documental5d9dbf8
publicado/relido no PR3 OPEN draft; ambos checksCI aprovados na consulta00:26Z.
Sem merge, deploy, promoção ou CONCLUSAO.json. Sprint01 aberta;02–05 não iniciadas.

Build único6cd8a86 aprovado:23XML/174backend sem falha/erro/skip, gate/hash
conferidos. Fonte de aplicação do head documental compatível, NÃO reconstruir.
Worker24/MainPID678986 mantém candidato683930 e continua identidade na última
consulta. Vinte pares focados consolidados aprovados, sem skip/flaky/retry;
console posterior tinha progresso em identidade, NÃO resultado global.
Não interromper/duplicar suíte ou lançar manutenção enquanto estiver ativo.

Registro visual privado contém14entradas inspecionadas: seis de formulários
têm origem/hash/cobertura já conferidos; oito de login/acessos/equipe/unidades
aguardam vínculo ao relatório final de identidade. Alguns alvos são componentes,
não páginas inteiras; notas explicitam limites e recortes adicionais vistos.
Restante visual/manutenção/troca/assistido/smokes/aceitação permanece pendente.
Hml3cd4eeb UP/PID399982 na última verificação; baseline449ce3c preservado.
STATUS/checkpoint privados identificam fontes, processos, logs e próximos comandos.
Este handoff fica local posterior ao push; preservar sem atribuir teste futuro.

## Retomada — ciclo24, 2026-11-05

Build36e49e7 e worker23 encerrados com falha, sem candidato novo. Git/PR3 draft,
CI0094839 e hml3cd4eeb UP/PID399982 conferidos. Nenhuma suíte pesada ativa.
Correção herdada de RetencaoIdentidadeTest revisada independentemente: sem
bloqueador identificado; schemas exclusivos preservam contagens e concorrência.
XML focado relido: seis testes, zero falha/erro/skip. Scanner310 e diff passaram.
Publicado6cd8a86/PR3 OPEN draft e ambos checksCI aprovados. Build único terminou
00:09:29Z de2026-11-06: gate/hash conferidos,23XML/174backend sem falha/erro/skip,
147Python e Angular/auditorias aprovados. Hash6e73242aa79e52847b2cfd3380d4974aa3cb1b9a5264b8a1b219a9b312cefebd.
Todas378entradas não-static são idênticas às do JARhml3cd4eeb; isso não aprova
deploy. Worker24 passou20focos(UI11/UI14/UI19/UI21×5), zero falha/skip/flaky/retry.
Às00:19Z executa identidade; resultado global ainda pendente. Seis de26capturas
visuais inspecionadas com notas/origem/hash conferidos; restante pendente.
Plano215 conferido, reentrada recusada sem alterar progresso. Não repetir build,
focos aprovados nem lançar suíte concorrente. Manutenção foi retirada do wrapper após revisão
identificar cancelamento inseguro; etapa separada, NÃO executada. Limite4h do
worker anunciado, sem teto da missão. Identidades SQL/OIDs hml conferidos;
baseline preservado. AGENTS novamente bloqueado, sem contorno.
Não reutilizar gate falho36e49e7 nem atribuir matriz96769ac ao Angular novo.
Sprint01 aberta;02–05 não iniciadas. Fontes documentais posteriores não alteram
o artefato nem exigem reconstrução. [Evidências](evidencias/sprint-01-retomada-ciclo-24.md).


## Encerramento — ciclo23, 2026-11-05

Aviso efetivo de orçamento quase esgotado recebido após Maven focado de retenção
retornar exit0; depois somente handoff obrigatório. Missão NÃO concluída.
Publicado0094839/PR3 OPEN draft, ambos checksCI aprovados e corpo relido. Sem
merge/deploy/promoção/CONCLUSAO.json. Sprint01 aberta;02–05 não iniciadas.

Matriz herdada96769ac terminou23:13:50Z:215pares únicos aprovados, sem falha/
skip/flaky/retry, relatórios/hashes conferidos. Não aprova Angular posterior.
Build36e49e7 terminou23:36:39Z exit1/release_gate=false: retenção esperou zero
exclusões e encontrou uma em schema compartilhado. Worker23 encerrou23:36:41Z
exit1 por gate ausente, SEM iniciar build0094839, seed, candidato ou E2E novo.
Ambas unidades inactive/MainPID0 relidas23:37:16Z. Não relançar o rótulo23.

Correção LOCAL SEM COMMIT isola toda RetencaoIdentidadeTest em dois schemas
próprios, preserva contagens exatas/concorrência e prova presença da sessão
bloqueada antes do desbloqueio e ausência após expurgo. Maven focado sob lock
retornou exit0; XML final não reconsolidado após o aviso. Não é gate integrado.
Revisão independente adicional recusada por limite2/2; não presumir aprovação.
Nenhuma regra de produto/backend/migration alterada por esse ajuste de teste.

Hml3cd4eeb UP/PID399982 confirmado no término do worker; baseline449ce3c
preservado. STATUS/checkpoint privados registram todos caminhos e falha. Preservar
teste/documentos locais; revisar/publicar ajuste, conferir CI e executar UM build
consolidado com teste corrigido, seguido de focos/matriz. Não reutilizar gate
falho nem disparar workers antigos fixados em fonte superada. Visual/manutenção/
troca/assistido/smokes/aceitação continuam pendentes.

## Incremento — ciclo23, 2026-11-05

Retomada conferiu Git/PR3 draft/CI36e49e7 e hml3cd4eeb UP. Workers21/22
preservados, sem duplicar/interromper. Às23:11Z,200pares únicos aprovados no
JAR96769ac; provisionamento ainda em execução, build36e49e7 não iniciado.

Revisão identificou senha só de espaços sem erro por campo. Vermelho pertinente
reproduzido; recuperação/cadastro/aceite corrigidos, sem normalizar senha válida.
Paridade com Java21 em1114112pontos Unicode confirmada; Hibernate efetivo usa
isBlank. Probes de formulários passaram nos três motores e typecheck passou;
API fictícia, não E2E. Segunda revisão sem bloqueador. Probe geral de perfis
expirou emWebKit, não aprovado integralmente. E2E ampliados ainda pendentes.

O incremento altera Angular; evidência/build anteriores não o aprovam. Recolher
despachante/build36e49e7 antes de novo build; não interromper. Manutenção/troca/
assistido/smokes/visual/aceitação pendentes. Sprint01 aberta,02–05 não iniciadas.
[Evidências e limites](evidencias/sprint-01-retomada-ciclo-23.md).

## Encerramento — ciclo22, 2026-11-05

Aviso efetivo do executor de orçamento quase esgotado após consulta22:52:32Z;
depois somente handoff obrigatório. Missão NÃO concluída. Publicado36e49e7/PR3
OPEN draft, ambos checksCI aprovados e corpo remoto relido;174backend na CI,
zero falha/erro/skip. Sem merge/deploy/promoção ou CONCLUSAO.json.

Worker21 preservado: último progresso22:51Z,150pares únicos aprovados no
JAR96769ac, convites ainda em execução. Despachante22/PID656883 aguarda término
para conferir matriz e iniciar UM build do36e49e7 congelado. Reentrada real
recusada e hash/progresso preservados22:52:32Z; novo build não observado. Não
iniciar concorrente: recolher unidades/resultados/latest.json primeiro.

Hml3cd4eeb UP e baseline449ce3c preservados na última leitura; sem mudança de
runtime. Probes/typecheck/compilação locais passaram, mas novo Angular ainda
sem E2E/build nativos; revisão visual/manutenção/assistido/aceitação pendentes.
STATUS e checkpoint privados registram caminhos/processos/limites/próximo passo.
Documentos finais locais posteriores ao push preservados; nenhum código
compilável novo. Sprint01 aberta;02–05 não iniciadas.

## Incremento — ciclo22, 2026-11-05

Atualização22:51Z: publicado36e49e7/PR3 OPEN draft, remoto/corpo relidos. Ambos
checksCI passaram; log confirma174backend sem falha/erro/skip, incluindo os novos
testes PostgreSQL de cancelamento/reuso e escrita isolada. Não é teste nativo novo.
Worker21 consolidou150 pares únicos no JAR96769ac, convites ainda em execução.
Despachante finito22 aguarda21, sem reconstruir/interromper. Só lança build único
do36e49e7 após verificar215pares/CI/fonte/hash/hml; unidade/PID/registros privados.
Recolher seu resultado/latest.json antes de lançar build. Ainda sem build/E2E
nativos do Angular novo. Hml3cd4eeb UP/baseline449ce3c preservados.

Worker21/fonte96769ac preservados sem interrupção ou repetição de build. Na
consulta22:35Z, cinco parcelas somavam115 combinações aprovadas, zero falha/skip/
flaky/retry; cadastro em execução. Não presumir resultado posterior nem global.

Revisão independente identificou foco perdido e erros de senha sem associação
ao campo. Vermelho pertinente reproduzido; corrigidos recuperação/cadastro/aceite,
entrada na verificação e espaçamento dos botões públicos. Probes de componentes
reais com serviço fictício passaram nos três motores; E2E ampliados, não executados
no novo Angular. Typecheck/compilação de testes passaram. Duas lacunas de isolamento
viraram testes PostgreSQL de cancelamento/reuso e escrita entre IDs coincidentes;
execução local aguarda fim do worker, não concorrer com rm_test. Segunda revisão
fortaleceu assertivas ARIA/eventos e liberação JDBC. Sem backend de produto alterado.

Hml3cd4eeb saudável na retomada, baseline preservado. Sem deploy/promoção/merge.
AGENTS segue bloqueado pelo executor; guia canônico contém autorização atual.
Próximo: conferir CI/testes novos e recolher21; depois construir artefato único
do incremento consolidado, foco de formulários e regressão integrada. Não atribuir
matriz96769ac ao Angular alterado. Sprint01 aberta,02–05 não iniciadas.
[Evidência e limites](evidencias/sprint-01-retomada-ciclo-22.md).

## Encerramento — ciclo21, 2026-11-05

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado após consulta
22:06:19Z; depois somente handoff obrigatório. Publicado96769ac/PR3 OPEN draft,
ambos checksCI aprovados e corpo relido. Sem merge/deploy/promoção/CONCLUSAO.json.

Build único96769ac aprovado;23XML/173backend e hash conferidos. UI04/UI35 passaram
dez combinações exatas/cinco projetos, zero falha/skip/flaky/retry; não repetidos.
Worker632199 mantém candidato637235/fonte imutável e continua identidade restante
na última consulta. Nenhum resultado global novo presumido. Não interromper,
duplicar suíte ou reconstruir o artefato. Registros privados apontam fonte/job/
manifests/logs; o rótulo de execução é de uso único e recusa reentrada.

Hml3cd4eeb UP/PID399982 na última verificação, baseline449ce3c preservado. Matriz
global, revisão visual restante, manutenção/troca/assistido/smokes/aceitação
continuam pendentes. Quatro capturas de matriz/equipe registradas com hash;
outros recortes inspecionados não equivalem à revisão integral. Documentos finais
locais posteriores ao push preservados; nenhum código compilável novo. Recolher
worker21 antes do próximo trabalho. Sprint01 aberta;02–05 não iniciadas.
[Evidências e limites](evidencias/sprint-01-retomada-ciclo-21.md).

## Incremento — ciclo21, 2026-11-05

Atualização21:57Z: build único96769ac aprovado/gate/hash conferidos,23XML/173backend
sem falha/erro/skip. UI04/UI35 passaram dez combinações exatas nos cinco projetos,
sem skip/flaky/retry; correção real verificada sem aumentar timeout. Ambos checksCI
aprovados após um retry limitado de download Ubuntu falho. Worker632199 mantém
candidato637235 e executa restante da matriz; não duplicar suíte nem build. Fonte
imutável do job/hash e comandos no STATUS privado. Quatro capturas revisadas
mobile/desktop com hash; UI35 revisado parcialmente topo/fim. Hml3cd4eeb UP,
baseline preservado. Sem troca/manutenção/aceitação/merge novos. NÃO reconstruir
para estes registros documentais. Próximo: recolher matriz/corrigir falhas,
completar revisão visual e fases operacionais existentes; Sprint01 permanece aberta.

Worker20 terminou21:20:20Z:42 aprovados/três falhas identidade, zero skip/flaky;
manutenção/troca não executadas. Hml3cd4eeb UP/PID399982 e PR3 OPEN draft/head600274f
conferidos. Não há build/suíte pesada herdada ativa. Alterações locais preservadas.

Renderização de vínculos revisada independentemente sem bloqueador identificado;
probe ampliado para troca de cartão com edição pendente e promoção com editor
aberto. Três motores passaram com API fictícia, typecheck/regressões locais,
scanner305/diff aprovados. Não equivalem a E2E. Próximo: publicar incremento,
build durável novo uma única vez, focoUI04/UI35 e matriz do novo artefato; depois
manutenção/ensaio assistido/smoke/aceitação. Sprint01 aberta;02–05 não iniciadas.
[Evidência e limites](evidencias/sprint-01-retomada-ciclo-21.md).

## Encerramento — ciclo20, 2026-11-05

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado recebido após
typecheck/regressões locais; depois somente handoff obrigatório. Não houve
merge, promoção nem novo build. Head publicado600274f/PR3 OPEN draft/base main
e corpo atualizado relidos; ambos checks CI desse SHA passaram.

UI01–03 corrigidos passaram quinze combinações nos cinco projetos, sem falha,
skip/flaky/retry. A rodada integrada posterior encontrou UI04 reprovado em
Chromium desktop e Firefox: no primeiro, timeout120s na captura após operações
de negócio. Não aprovada. Worker finito ainda ativo na última consulta21:15Z,
MainPID619890/candidato619911, fonte imutável600274f/JAR47ca909. Resultado final
NÃO observado; recolher antes de outra suíte/build/migration. Tentativa explícita
de parar o worker foi bloqueada pelo executor; não contornada. Sem troca hml
iniciada no último estado, fase identidade. Último runtime verificado3cd4eeb UP;
baseline anterior preservado. Não inferir verificação posterior ao aviso.

Correção LOCAL posterior, ainda SEM COMMIT: edição de vínculos monta unidades
somente de um funcionário por vez, mantendo perfil/ativo/salvar sempre visíveis.
Vermelho Angular real: seis funcionários/cem unidades geravam506checkboxes em
vez dos seis da lista compacta. Probes corrigidos passaram em Chromium/Firefox/
WebKit, com teclado, recarga falha, seleção preservada, payload/leitura posterior,
360/768/1280px e alvos/separação de botões. API desses probes é FICTÍCIA, não E2E.
Capturas revisadas e espaçamento corrigido; doze capturas finais privadas.

Typecheck final, lógica de vínculos, quatro regressões de sessão, duas de eventos,
cinco de exportação, scanner305 e diff passaram. Comando anterior combinado
expirou depois dos probes; typecheck/regressões foram reexecutados com exit0.
Revisão independente desse NOVO incremento foi recusada pelo limite2/2; não
substituída por aprovação. Preservar alterações locais em componente, UI35,
probe existente e documentação. Não atribuir testes/JAR47ca909 ao Angular novo.

Próximo: recolher worker20/relatórios, revisar independentemente o diff local,
publicar após gate de revisão e construir novo artefato uma única vez, quando
nenhuma suíte pesada estiver ativa. Validar UI04/UI35 e regressões afetadas,
depois matriz integrada, manutenção/troca/ensaio assistido e aceitação. Não
relançar o runner20 automaticamente: ele está fixado no JAR/fonte anteriores.
Sprint01 aberta;02–05 não iniciadas. AGENTS permanece bloqueado pela ferramenta;
guia canônico contém autorização atual. [Evidência](evidencias/sprint-01-retomada-ciclo-20.md).

## Retomada — ciclo20, 2026-11-05

[Evidências e limites](evidencias/sprint-01-retomada-ciclo-20.md). Estado real
reconciliado: head2daf5c9/PR3 OPEN draft, ambos checks aprovados; hml3cd4eeb UP,
baseline449ce3c preservado. Nenhum worker antigo vivo; os registros abaixo que
os descrevem ativos são históricos.15b aprovou nove famílias/170combinações;
16b encerrou identidade com44aprovações/1falha UI01/tablet, zero skip/flaky.
16/17 recusaram seguir, sem manutenção/troca/ensaio assistido novos.

Trace aponta asserção encerrada antes de enviar POST logout204. Foco original
UI01/tablet passou uma vez, sem apagar a intermitência. Correção sincroniza HTTP
e acrescenta prova do mesmo access token200→401; typecheck e quinze combinações
UI01–03/cinco projetos passaram, zero falha/skip/flaky/retry. Duas revisões
independentes realizadas; diff final/runner sem novo bloqueador. Matriz45 e
manutenção/troca/smokes ainda pendentes. Build47ca909 reutilizado:23XML/173backend sem
falha/erro/skip e hash conferidos, fonte de aplicação compatível. Não reconstruir
para alterações só de testes/docs. Atualização AGENTS solicitada foi bloqueada
pelo executor; não contornada. Guia canônico atualizado com exclusão segura de
branches após merge autorizado. Sprint01 aberta;02–05 não iniciadas.

## Incremento — retomada ciclo17, 2026-11-04 local

[Evidências e limites da rodada](evidencias/sprint-01-retomada-ciclo-17.md).

Atualização02:12Z: contratos empresariais antes ausentes documentam treze operações
existentes (identidade/matriz/equipe/acessos). Validação OpenAPI, schemas e refs
passou; probe HTTP real no hml3cd4eeb confirmou dezoito verificações de schemas,
sessões próprias, leituras e negativos, sem alterar matriz/equipe/unidades.
Não equivale à matriz completa nem testa os PUTs de negócio novamente. Relatório
privado ligado ao SHA/hash servido; não exigiu novo build. CI dcf1831 ainda em
consolidação. Worker15b já aprovou também cadastro20/recuperação15/convites20/
plataforma15; demais fases continuam em execução, sem promoção.

Workers15b/16/16b preservados, sem repetir build47ca909. Exportação15, eventos40
e verificação15 passaram; identidade herdada falhou conforme registro anterior e
aguarda reexecução corrigida pelo16b. CI0155ae3 falhou somente no download Maven;
uma reexecução do job falho passou, ambos checks do SHA aprovados. Não é novo gate
de runtime. Hml3cd4eeb/UP e originalOID16392 bloqueado/clone135836 conferidos.

Revisão independente do roteiro assistido identificou preflight tardio, exclusão
interrompida entre UI/CLI e retomada incompleta. CLI agora oferece preflight sem
mutação e herança explícita do mesmo lock; vermelho observado,147Python passaram,
incluindo processo filho real e recusa concorrente. Roteiro privado corrigido
ainda preparado, NÃO executado em hml. Sem promoção/merge; Sprint01 aberta.
Capturas de verificação/cadastro mobile e desktop inspecionadas; não constituem
aprovação da matriz inteira. Próximo: recolher execuções sem duplicar, revisar
resultados/capturas restantes, executar ensaio assistido quando gates liberarem.

## Encerramento — retomada ciclo16, 2026-11-04 local

Aviso efetivo de orçamento quase esgotado recebido após gravar STATUS privado;
depois somente handoff obrigatório. Missão NÃO concluída. Sem merge, promoção
ou CONCLUSAO.json; nenhum build repetido nem worker interrompido.

Publicado0155ae315114fe1208aa920f6d1782811a259389, remoto/PR3 OPEN draft/base main
relidos. Corpo atualizado e conferido01:41Z de2026-11-05. CI0964ecb passou nos
dois checks; CI291af3d teve um success com173backend/145Python confirmados no log.
Segundo check291af3d e CI0155ae3 ainda não consolidados no encerramento.

Build47ca909 reutilizado;23XML/173backend sem falha/erro/skip recontados. Worker15b
aprovou15combinações UI32/UI42/UI43 e identidade terminou37aprovações/8falhas:
UI04 cinco projetos, UI08 mobile/tablet/WebKit, zero skip/retry/flaky. Correções
publicadas, ainda sem reexecução. Última fase01:40Z: eventos. Não inventar resultado
das famílias futuras. Fonte15b não contém as correções posteriores.

Workers16/16b finitos permanecem em espera pelos predecessores, sem interrupção.
16 não instala se15b falha;16b reexecuta família identidade45 corrigida no MESMO
JAR e só continua manutenção/troca/smokes após demais famílias e CI aprovadas.
Manifestos/scripts/fontes/locks no STATUS privado. Recolher antes de outra suíte.

Hml3cd4eeb/UP/PID399982 preservada na última verificação; listeners loopback
conferidos01:38Z. OriginalOID16392 bloqueado e clone135836 ativo; baseline449ce3c
não promovido. Substituição frontend ainda NÃO executada nativamente. Jornada
assistida preparada/sintaxe aprovada, NÃO executada. Relatório privado é snapshot
01:30:54Z, anterior à consolidação identidade; STATUS final distingue resultados.
Oito capturas-alvo/quatro adicionais inspecionadas, revisão integral pendente.
Sprint01 aberta;02–05 não iniciadas. Este handoff fica LOCAL posterior ao push.
[Evidência](evidencias/sprint-01-retomada-ciclo-16.md).

## Incremento — retomada ciclo16, 2026-11-04 local

Build47ca909 reutilizado SEM reconstrução; fonte privada limpa conferida. Worker15b
iniciado e exportação/UI32/UI42/UI43 passou quinze combinações nos cinco projetos,
zero falha/skip/flaky/retry. Demais famílias continuam sequencialmente; não duplicar
suíte ou interromper processo. SQL dev/test/hml e CI721b068/PR3 draft conferidos.

Substituição restrita de frontend implementada, ainda não executada em hml. Dois
JARs têm todas as entradas fora de static idênticas na comparação real. Duas
revisões independentes, achados de recuperação reproduzidos/corrigidos;145Python
passaram. Não relaxa migrations nem promove evidência antiga. Próximo: recolher
E2E, ensaio novo e substituição/smoke quando lock livre; revisão visual integral
e jornada assistida hml continuam pendentes. Hml3cd4eeb UP/baseline449ce3c
preservados. Sprint01 aberta;02–05 não iniciadas. [Evidência](evidencias/sprint-01-retomada-ciclo-16.md).

## Encerramento — retomada ciclo 15, 2026-11-04 local

Aviso efetivo de orçamento quase esgotado após preparar o runner de retomada
E2E; depois somente handoff obrigatório. Missão NÃO concluída. Sem merge,
promoção ou CONCLUSAO.json. Nenhum build interrompido/repetido.

Build47ca909 concluiu00:53:04Z de2026-11-05, exit0/release_gate=true; hash
674b00421e6b7ee9d8fd54047401755acbf444921acc1d67547fb9ef22aa02be.
Gate/hash/fonte atual conferidos e XML recontado:23suítes/173backend, zero falha/
erro/skip. Angular/probes/auditorias passaram. NÃO reconstruir esse artefato.

Worker15 terminou00:53:08Z exit1 ANTES de seed/candidato/E2E: link node_modules
não era ignorado por padrão terminado em barra e deixou a fonte privada suja.
Diagnóstico confirmado por git status; exclusão LOCAL exata do link acrescentada
em .git/info/exclude, sem alterar fonte/testes nem relaxar clean_sha. Porta8089
livre e fixtures/candidato novos ausentes na última consulta00:53:56Z.
Runner15b finito preparado para reutilizar o job e executar a matriz; NÃO iniciado
antes do aviso. Conferir fonte limpa e lançar o script privado, sem repetir build.

Publicado721b06821828f289a7749ec716a81135e934e988; remoto/PR3 OPEN draft/base main
e corpo atualizado relidos. CI51e3456 aprovada nos dois checks; CI do head
documental721b068 não consolidada. README/índices/Sprint01 corrigidos localmente
depois do push; preservar esses arquivos e este handoff, ainda sem commit.

Homologação3cd4eeb preservada, último runtime observado UP/PID399982; baseline
449ce3c e originalOID16392 bloqueado conservados, clone135836 ativo. Wrapper
assistido hml ainda sem ativação real; somente coordenação131Python e recusa real
de lock aprovadas. Raiz privada do projeto restringida0775→0700 após conferência.
Relatório privado é snapshot00:37:27Z anterior ao término; checkpoint/STATUS
finais distinguem o resultado posterior. Sprint01 aberta;02–05 não iniciadas.
[Evidência](evidencias/sprint-01-retomada-ciclo-15.md).

## Incremento — retomada ciclo 15, 2026-11-04 local

Publicado47ca909/PR3 OPEN draft, ambos checksCI aprovados. Worker13 encerrou
00:21:09Z:193combinações aprovadas/2falhas UI32 de captura, zero skip/flaky;
regressão global reprovada. Fundação hml20combinações passou com OIDs, smoke
de identidades ainda em execução na consulta00:29Z. Worker15 finito aguarda
13/14 para build único de47ca909 e matriz do novo JAR; sem promoção/merge.

Despacho assistido hml por UUID implementado em scripts, mantendo timer dev/test
restrito. Exige artefato/runtime/manutenção/OIDs, intenção durável e read-back.
Revisão independente encontrou fsync ausente em ancestrais novos; vermelho
reproduzido e correção testada inclusive pelo main.131Python passaram. Execução
real da ativação ainda pendente, não confundir unitário com homologação da fila.

Git/PR3 draft/CI de85872fd e hml3cd4eeb UP conferidos. Workers13/14 preservados:
plataforma e estado comercial passaram quinze combinações cada; provisionamento
ainda em execução. Sem promoção/merge nem repetição do build antigo.

Exportação herdada revisada independentemente: nenhum bloqueador identificado.
UI42 agora exige explicitamente a nova resposta GET disparada pelo download,
distinguindo reconsulta de polling/cache. Cinco testes JS de exportação, quatro
de eventos, typecheck aplicação/E2E,123Python, scanner e diff passaram. Logout/
troca de unidade pendentes são cobertos em lógica, não por E2E dedicado. Captura
UI32 corrigida e exportação ainda precisam de execução real em candidato novo.
Build novo aguarda término das suítes herdadas; uma suíte pesada por vez.
Sprint01 aberta;02–05 não iniciadas. Preservar release saudável e fontes privadas.

## Encerramento — retomada ciclo 14, 2026-11-04 local

Aviso efetivo de orçamento quase esgotado recebido após correção local da captura
UI32; depois somente handoff obrigatório. Missão NÃO concluída, sem merge,
promoção ou novo build. Nenhum worker interrompido/duplicado. SemCONCLUSAO.json.

Publicado85872fdfacd14cf6ffb5672d4d47154674a2a159; remoto/PR3 OPEN/draft/base main
relidos, dois checksCI aprovados. Consolidador/promotor revisado e testes verdes;
NÃO executado para aceitar baseline. Homologação3cd4eeb/hash1697a473d968c0246a0b83b23bbd192b7e7fddbc282f061d66cf5f08a6c9d744,
UP/PID399982 na última leitura00:01:43Z de2026-11-05. OriginalOID16392 bloqueado,
cloneOID135836 ativo; healthy.json449ce3c preservado.

Worker13 ainda ativo: verificação15/cadastro20/recuperação15/convites20/identidade35
aprovados; eventos43aprovados/2falhas. Última fase00:04:14Z era plataforma, sem
resultado consolidado observado. UI32 Firefox/WebKit falhou na captura fullPage
acima32767px; correção local usa componente completo, mantém assertivas e NÃO
foi reexecutada. UI04/UI05 anteriores não repetidos. Worker14 finito aguarda13,
depois fundação/smoke com OIDs no MESMO JAR; fonte85872fd, sem promoção.

Exportação JSON mínima implementada LOCALMENTE via reconsulta autorizada, cinco
testes JS e quatro regressões de eventos aprovados;123Python/typecheck/scanner
passaram antes da última correção de captura. UI42/UI43 descobertos, não executados.
Terceira revisão independente recusada por limite2/2; incremento permanece SEM
COMMIT/BUILD. Preservar todos os arquivos locais; não usar gate antigo no Angular
novo (recusa real conferida). Onze imagens inspecionadas, revisão integral pendente.

Próximo: recolher workers13/14 sem duplicar; revisar exportação/captura local,
publicar e construir candidato novo somente após suíte pesada encerrada. Corrigir
e reexecutar falhas; completar visual/fila hml/gate/promotor. Sprint01 aberta;
02–05 não iniciadas. [Evidência](evidencias/sprint-01-retomada-ciclo-14.md).

## Incremento em execução — retomada ciclo 14, 2026-11-04

Retomada conferiu e91a12f/PR3 draft/CI verde, hml3cd4eeb UP/PID399982,
originalOID16392 bloqueado e cloneOID135836 ativo. Regressão herdada preservada;
verificação15/cadastro20/recuperação15/convites20 aprovados até23:45Z, identidade
em execução. Não repetir build nem interromper worker.

Novo consolidador/promotor em validação, sem promoção real: exige cobertura
exata do mesmo JAR, manutenção, OIDs hml e capturas revisadas. Revisão independente
encontrou vínculo de clone ausente, captura reutilizável e finalização parcial;
correções e testes adicionados. Smoke antigo sem OID não libera este promotor:
reexecução direcionada documentada necessária, sem apagar o resultado anterior.
Sprint01 NÃO concluída; exportação e demonstração assistida da fila hml ainda
pendentes, além do gate integrado/revisão visual.02–05 não iniciadas.

## Encerramento — retomada ciclo 13, 2026-11-04

Aviso efetivo de orçamento quase esgotado recebido após consulta23:18:53Z;
depois somente handoff obrigatório. Missão NÃO concluída. Sem merge nem
CONCLUSAO.json; nenhum build repetido ou worker interrompido.

Head publicado e91a12f20c6f82653862ec188fa3b2dbb3686bfc, remoto/PR3 OPEN/draft/
base main/corpo relidos. Ambos checks CI desse head passaram na consulta final.
Este handoff posterior ao push fica local; preservar.

Hml serve identidade3cd4eeb, hash1697a473d968c0246a0b83b23bbd192b7e7fddbc282f061d66cf5f08a6c9d744,
HTTPS loopback/UP/PID399982 na última verificação23:12Z aproximadamente.
Original hmlOID16392 bloqueado, zero conexões; cloneOID135836 ativo. Baseline
healthy.json449ce3c preservado, NÃO promovido. Dez contas fictícias e acesso
privado preparados, API e smoke hml50combinações aprovados, revisão visual parcial.

Worker finito de regressão permanece ativo/MainPID408252 às23:18:53Z, candidato
próprio rm_test PID412215. Fonte imutável dc3240c/JAR3cd4eeb. Verificação passou
15combinações e cadastro20, zero falha/skip/retry/flaky; fase recuperação em
execução, demais resultados ainda não observados. Não repetir nem interromper:
recolher unidade/manifests/logs antes de outra suíte, build ou migration.
UI04/UI05 já aprovados no mesmo artefato e deliberadamente não repetidos.

Relatório privado navegável é snapshot23:09:58Z, anterior aos dois resultados
acima; STATUS/checkpoint privado finais distinguem isso. Próximo: recolher/corrigir
regressão, completar fundação no mesmo JAR, revisão visual/restantes critérios e
promotor de identidade; só então gates/merge Sprint01.02–05 não iniciadas.
[Evidência](evidencias/sprint-01-retomada-ciclo-13.md).

## Incremento — retomada ciclo 13, 2026-11-04

Manutenção corrigida REAL aprovada22:42:59Z:2061tabelas/19146linhas, clone/migração,
três startups, contas/negativos e retorno por OID. Fonte1c8402b/JAR3cd4eeb;
build e UI04/UI05 não repetidos.106Python e dois checksCI aprovados; revisão
independente sem novo bloqueador no incremento herdado, publicado no PR3 draft.

Hml agora serve3cd4eeb/HTTPS/UP, PID399982. Original fundação preservado/bloqueado;
healthy.json continua449ce3c. Bootstrap real: dois administradores em A/B, A1/A2;
seed API/captura: cinco perfis/dois clientes; operador SaaS owner com senha distinta.
Read-back/negativos/logout API passaram, mas NÃO aprovam UI/matriz/Sprint.

Smoke hml de dez identidades/cinco projetos implementado; execução ainda pendente.
Revisão encontrou PID duplicado/fixture aceitando cliente repetido; reproduzidos
e corrigidos. Não promove baseline. [Evidência](evidencias/sprint-01-retomada-ciclo-13.md).
Próximo: executar smoke, revisar capturas/corrigir, completar matriz/promotor.
Sprint01 aberta,02–05 não iniciadas; sem merge/CONCLUSAO.json.

Atualização23:07Z: smoke hml passou50combinações exatas, zero falha/skip/flaky/
retry; fonte dc3240c/JAR3cd4eeb, duração535545ms. SHA/hash/PID permaneceram estáveis;
baseline NÃO promovido. Revisados oito recortes mobile/tablet/desktop, legíveis
e sem overflow observado; não é inspeção integral das telas.111Python passaram.
CI dc3240c aprovada nos dois checks. Worker finito de regressão iniciou somente
depois do smoke e prepara/executa as demais famílias no mesmo JAR em rm_test;
nenhum resultado final observado nesta gravação. Não repetir build/UI04/UI05.

## Encerramento — retomada ciclo 12, 2026-11-04

Aviso efetivo de orçamento quase esgotado após gravar a evidência deste ciclo;
depois somente handoff obrigatório. Missão NÃO concluída. Sem merge/deploy novo,
sem CONCLUSAO.json. Alterações deste ciclo NÃO commitadas/publicadas; preservar
também os dois documentos modificados herdados. PR3/head2c5acd2 OPEN/draft e
ambos checks CI desse head foram conferidos na retomada, não aprovam código local.

Build herdado3cd4eeb consolidado:23XML/173backend, zero falha/erro/skip,
gate/hash correspondentes. Worker11 terminou22:03:26Z exit1: UI04/UI05 passaram
dez combinações nos cinco projetos, sem skip/retry/flaky; manutenção falhou
por out of shared memory no inventário de rm_test, ANTES do clone. Não instalou
candidato hml nem executou bootstrap. Unidade worker11 inactive/MainPID0.
Última verificação hml22:04:05Z:449ce3c UP/PID380082; baseline preservado.

Correção de inventário opt-in libera locks por tabela via savepoint na mesma
transação RR; nenhuma alteração global de PostgreSQL. Probe real passou:
2061tabelas/19140linhas, snapshot preservado,7,45s. Reensaio integral de manutenção
NÃO iniciado após correção. Escritores próprios devem permanecer parados e DDL
externo ausente; o opt-in não foi habilitado no backup concorrente.

Novo scripts/hml_accounts.py cria massa por API/captura local com intenções
privadas, cinco perfis/dois clientes, guards de runtime/hash/OIDs e read-back.
NÃO executado em hml: depende do bootstrap inicial, ainda ausente. Duas revisões
independentes; achados corrigidos com dois vermelhos comportamentais e seis
testes focados verdes. Suíte Python final exit0; total posterior ao novo teste
de inventário não recontado após aviso. Contagem anterior conferida105.

Próximo: revisar/publicar diff local após checks; criar fonte imutável corrigida
e reexecutar somente manutenção no JAR3cd4eeb já aprovado (sem repetir build/E2E).
Se aprovada, instalar candidato, executar bootstrap inicial e novo seed, validar
matriz hml/SaaS/promotor. Nenhum worker novo foi lançado neste ciclo.
[Evidência e limites](evidencias/sprint-01-retomada-ciclo-12.md).

## Encerramento — retomada ciclo 11, 2026-11-04

Aviso efetivo de orçamento quase esgotado recebido após consulta de21:53:33Z;
depois, somente gravações obrigatórias de handoff. Missão NÃO concluída.

Build durável3cd4eeb terminou21:53:28Z, exit0/release_gate=true, hash
1697a473d968c0246a0b83b23bbd192b7e7fddbc282f061d66cf5f08a6c9d744.
Log informa Maven16:42, BUILD SUCCESS e auditoria94pacotes sem achados. Não foi
recontado XML completo após o aviso;173backend é o resultado CI conferido antes,
não uma nova contagem local. NÃO reconstruir o artefato para mudanças de scripts/docs.

Worker finito11 continua independente e não foi interrompido. Última fase
observada21:47Z era aguardando-build; possível avanço após o término NÃO foi
conferido. Nenhum resultado E2E/manutenção/seed novo aprovado neste encerramento.
Antes de agir, recolher manifests/resultados/unidade/PIDs e conferir hml real.
O worker pode instalar candidato hml somente após seus gates e retorna em falha;
não presumir que a fundação ainda esteja servida nem que o seed já tenha ocorrido.

Último hml verificado21:47Z:449ce3c UP/PID380082, banco original restaurado.
Head publicado2c5acd24a8c9c8ad912bfb3a873ed17d1f47a95f, remoto e PR3 OPEN/draft/
base main/corpo relidos. CI80c446a aprovada nos dois checks; CIhead documental
ainda não consolidada. Sem merge/CONCLUSAO.json. Registros finais locais posteriores
ao push; preservar. Relatório privado permanece snapshot21:47Z, anterior ao resultado
do build; STATUS distingue essa atualização. Sprint01 aberta,02–05 não iniciadas.

## Retomada ciclo 11 — incremento de manutenção

Estado consolidado às 21:44Z: retorno corrigido REAL aprovado, original hml
OID16392 e cinco tabelas/três linhas recuperados integralmente. Fundação449ce3c
UP/PID380082. Candidato125325 preservado/bloqueado, nenhum banco apagado;
`healthy.json` permaneceu intacto. CI80c446a passou nos dois runs, com log de
173 backend e99 Python sem falha/erro/skip. CI3cd4eeb havia falhado por umask;
guardas não foram relaxadas, journal agora fixa0600 antes de escrever.

Build durável3cd4eeb em execução, não repetido para correção posterior de scripts.
Fonte do worker80c446a em clone imutável; worker finito aguarda build e CI, depois
executa dez combinações UI04/UI05, manutenção rm_test e, somente se aprovadas,
instalação/seed inicial hml por CLI/API. Falha após instalar exige retorno.
Não é coordenador adicional nem promoção de baseline; fases futuras não aprovadas.
Registros privados identificam job, unidade, PID, scripts e logs. Não iniciar
outra suíte/build/migration enquanto essas execuções estiverem ativas.
[Evidência e limites](evidencias/sprint-01-retomada-ciclo-11.md).

Atualização: transição REAL serviu identidade e847fee por HTTPS no banco hml
clonado, migrador Java0 e deploy comum recusado durante manutenção pendente.
Retorno inicial falhou antes de mutar o banco: OID PostgreSQL foi serializado
como string, enquanto resume exigia inteiro. Original segue bloqueado/preservado;
candidate health não promoveu baseline. Vermelho da representação reproduzido
e correção preserva OIDs exatamente, sem editar ledger. Retorno corrigido pendente
neste registro. Não iniciar build concorrente antes de reconciliar a tentativa.

Worker10 consolidado: vínculos5 aprovados; identidade42 aprovados/3falhas,
sem skip/retry/flaky. UI04 carregamento incompleto; UI05 não encontrava unidade
após recarregar lista ordenada com mais de50 registros. Testes corrigidos para
aguardar cargas e percorrer paginação real, mantendo assertivas. Typecheck passou;
reexecução ainda pendente. Segunda revisão independente do deploy e opt-in Java
não encontrou bloqueador novo antes da descoberta nativa de OID textual.

Missão não concluída. Git/PR3 OPEN draft e CI0eb0a70 conferidos; hml449ce3c
saudável/PID41392 preservada. Bancos dev/test/hml e original rm_test OID conferidos;
nenhuma tentativa de conclusão rejeitada encontrada. Worker10 terminou com falha
global, resultado detalhado ainda em consolidação; não repetir build herdado.

Implementado caminho explícito da primeira transição hml para identidade e
retorno por OID, sem promoção de healthy.json. Revisão independente encontrou
contorno por deploy comum, serviço não verificado após retorno e dependência
indevida do JAR candidato para recuperar; reproduzidos e corrigidos. 97 testes
Python passaram. Ensaio real do novo caminho ainda pendente neste registro.
Alteração Java de opt-in técnico para provisionamento hml está local e separada;
três unitários passaram após vermelho pertinente. Não implantada nem gate completo.
Próximo: executar transição/retorno com artefato existente identificado; validar
novo build para provisionamento e continuar matrizes hml. Sprint01 aberta,02–05
não iniciadas. Guardas e últimos dados/release saudáveis permanecem preservados.

[Índice](README.md) · [Ciclo 10](evidencias/sprint-01-ciclo-10.md) · [Cobertura](evidencias/cobertura.md)

## Encerramento — retomada ciclo 10, 2026-11-04

Aviso efetivo de orçamento quase esgotado recebido após gravar STATUS privado;
última verificação consolidada21:05:00Z, consultaCI/data21:05:05Z. Depois do aviso,
somente gravações obrigatórias de handoff. Missão NÃO concluída.
Head publicado0eb0a70b11071148db9550991a6434bb87413dd4, PR3 OPEN/draft/base main,
remoto/corpo relidos e ambos checksCI desse head SUCCESS. Documentos de cobertura,
evidência e checkpoint atualizados após o push permanecem locais; preservar.
Não houve merge/deploy. Worker E2E10 permanece independente, sem interrupção
deliberada; resultado ainda não consolidado no último snapshot. Recolher antes
de iniciar outra suíte/build/migration. STATUS privado detalha processos e bancos.
Relatório privado ciclo10 e checkpointJSON gerados; SQL dev/test/hml e retorno
do OID original conferidos. Hml449ce3c UP/PID41392 preservada. SemCONCLUSAO.json.

## Registro do incremento — retomada ciclo 10

Build/worker9 de e847fee ativos na retomada, preservados sem repetição. Git,
PR3 OPEN/draft, CI e hml449ce3c UP/PID41392 conferidos. CI f1e58de possui um check
aprovado e outro falho: corrida entre recarga do modelo e reconciliação do @for
no probe, identificada por revisão independente. Barreira ApplicationRef.whenStable
aplicada após operações; três motores passaram localmente com API fictícia.
Não é aprovação E2E nem liberação da Sprint. Revisão de snapshot/preparação JVM
sem regressão bloqueante identificada. [Evidência](evidencias/sprint-01-retomada-ciclo-10.md).
Atualização: build e847fee terminou exit0/gate true,170backend sem falha/erro/skip,
hash7bd1db646ab2ddabe4a92facb133fb41cc2af85e85429b813223e3df3caa19dd.
CI a939142 aprovada nos dois checks. Worker9 terminou exit1: UI35 quatro aprovadas/
uma falha WebKit; UI41 cinco aprovadas, zero skip/retry/flaky. Sincronização UI35
corrigida em0eb0a70 e typecheck E2E passou; não apagar falha anterior.

Ensaio de manutenção REAL aprovado21:02:13Z, fonte242c4a3/JARe847fee:
1853tabelas/17301linhas iguais no original, clone e retorno; originalOID16389
preservado, candidatoOID125314 bloqueado após retorno. Migrador Java0, DDL de
teste confirmado seguido de falha SQL injetada, três startups systemd e três
contas/negativos por fase. Unidade do ensaio encerrada; hml449ce3c/PID41392
preservada.83Python aprovados; dois revisores independentes, achados corrigidos.
Primeiro preflight recusou fixture de chaves diferente antes de mutação; corrigida
somente configuração privada, mantendo as contas e a guarda.

Worker E2E10 finito iniciou após manutenção, fonte0eb0a70/JAR e847fee, para UI35
nos cinco projetos e45combinações de identidade. Ainda sem resultado consolidado
neste registro. Não repetir build nem lançar suíte/migration concorrente. STATUS
privado contém unidade, manifests e caminhos. Próximo: recolher/corrigir E2E,
integrar manutenção/promotor e matriz hml Sprint01; guardas atuais continuam.
Sprint01 aberta,02–05 não iniciadas; sem merge/deploy/CONCLUSAO.json.

## Encerramento — retomada ciclo 9, 2026-11-04

Aviso efetivo de orçamento quase esgotado recebido após consulta20:18:37Z;
depois somente gravações obrigatórias de handoff. Missão NÃO concluída.
Publicado e remoto/PR relidos: f1e58ded3ff477bb0c40b07846edf5ee8b2e27c6,
PR3 OPEN/draft/base main. CI desse head tem um check FALHO e outro PENDENTE na
última consulta; causa da nova falha NÃO investigada após o aviso. Não mesclar.

Worker8 terminou exit1 por restore falho, mas E2E S01-UI36–40 aprovou exatamente
25 combinações, zero skip/retry/flaky; inventário recontado independentemente.
Build herdado e9d23d9 tem167 backend sem falha/erro/skip. Recortes de cartão
Cozinha mobile e Atendimento tablet revisados; não são revisão de tela inteira.

Restore corrigido REAL aprovado às20:18:10Z:1645 tabelas,100 empresas,15684 linhas,
snapshot consistente e dump com hash. Banco e aplicação em cluster isolado:
login das três contas, negativos tenant/unidade/administração, restart, sessões,
outbox cifrada criada após restore, reset/reuso e outras contas preservadas.
Processos próprios recolhidos. Limites: não cobre mídia, tokens/outbox anteriores
ao backup, backup externo, manutenção/migrations/deploy hml nem encerraX15.

Worker9 finito permanece ativo, SHA fixoe847fee91fa683fcb09315ea2b0bd8fc66e0be92;
após restore iniciou build durável próprio. Job/PID/scripts no STATUS privado.
Não interromper/repetir. Esse clone NÃO contém f1e58de de sincronização do probe;
novo build/gate/E2E/native-runtime ainda não consolidados. Próximo: recolher
worker/job e diagnosticar CI f1e58de; se build falhar, preservar causa antes de
novo lançamento. Depois finalizar seleção/E2E e manutenção/promoção Sprint01.

69 Python, três unitários Java de preparação e probes de templates nos três
motores passaram. Tentativa adicional de revisão independente de snapshot e
otimização da fixture recusada pelo limite2/2; não há aprovação substituta.
Fonte/evidências em [ciclo9](evidencias/sprint-01-retomada-ciclo-9.md).
Relatório privado snapshot20:18:28Z; STATUS distingue consulta posterior.
Hml449ce3c UP/PID41392 verificada, sem restart/migration/deploy. Sem merge,
semCONCLUSAO.json. Sprint01 aberta;02–05 não iniciadas. Registros finais locais
posteriores ao push; preservar na retomada. Corpo do PR ainda não atualizado.

## Registro intermediário — retomada ciclo 9

Missão não concluída. Build herdado e9d23d9 terminou às19:54:37Z, exit0/gate true,
hashfc5cea0401ced562d6375dc142f3fd8364f8fb0272774635f18bc0f80eb442ad.
Worker8 preservado; restore falhou no pg_dump por locks e prosseguiu em E2E dos
cinco perfis. Resultado final ainda não observado. Não repetir worker/build.
CI8fd748c aprovada nos dois runs; hml449ce3c UP/PID41392, sem deploy/migration.

Incremento: contrato runtime de identidade/TLS, consumo de job durável mantendo
SHA original e guardas de fonte compilável, recusa de downgradeHTTP e de gate
S00 para identidade. Revisão independente apontou ancestrais inseguros e recarga
UI sem resposta conferida; corrigidos. Wrappers de promoção Sprint01 e manutenção
continuam pendentes; a guarda de migrations NÃO foi removida.

Probe Angular real nos três motores agora verifica payloads e leitura posterior
de equipe/matriz/convite, com API fictícia explicitamente rotulada; incluído nos
gates. S01-UI35 ampliado e S01-UI41 escrito; E2E corrigido ainda pendente.
68 testes Python passaram, incluindo novas guardas e leitor de snapshot separado
(mais um teste de grupo foi acrescentado depois; consolidação pendente).
Preparação da fixture passa a migrar uma vez por JVM, mantendo validação real
de alvo em cada chamada. Vermelho comportamental e três unitários verdes; houve
uma falha intermediária de compilação por classes transitórias ausentes no target,
reexecutada com sucesso. Ganho e regressão PostgreSQL integrados ainda pendentes.
Falha de locks não exige restart: inventário agora usa sessão leitora encerrada
antes do dump, mantendo snapshot exportado; reexecução real pendente. Sem merge,
sem Sprint01 concluída,02–05 não iniciadas, semCONCLUSAO.json.

## Encerramento — retomada ciclo 8, 2026-11-04

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado recebido após
snapshot19:31:15Z; depois somente gravações obrigatórias de handoff. Nenhum
build/worker ativo foi interrompido para encerrar a chamada. Sem merge/deploy.

Head8fd748c59d2595a43191e8e9826649f38668d27a publicado; remoto e PR3
OPEN/draft/base main/head relidos. CI desse head ainda IN_PROGRESS na última
consulta; não transferir aprovação doe9d23d9. Correção visual tem vermelho/verde
Angular real nos três motores, com API fictícia; E2E corrigido e revisão independente
adicional pendentes. Corpo atualizado do PR foi preparado privadamente, ainda
não enviado; o corpo remoto continua anterior e deve ser atualizado na retomada.

Build durável e9d23d9 ativo, MainPID312464; worker8 MainPID308589 aguarda gate,
depois massa exclusiva/restore/aplicação e25combinações dos cinco perfis. Nenhum
resultado novo consolidado observado. NÃO contém seletor corrigido8fd748c.
STATUS privado registra job, scripts, logs e limites. Não iniciar outra suíte
pesada, migration ou build antes de recolher essa execução finita.

Relatório privado e checkpoint estruturado gerados às19:30:47Z, agregando XML e
25combinações herdadas com contagem exata e reprovação visual explícita. SQL
dev/test/hml confirmou rolesapp separadas emloopback55432; hml449ce3c UP/PID41392,
hashd9b95b1e46b0a5f0baf8fc13a640a51b751fd1e04b3654e77295ad29f5980e77.
Não houve verificação posterior ao aviso. Próximo: recolher worker8, corrigir
falhas, incorporar seletor corrigido em candidato identificado e reexecutar
jornadas afetadas, depois manutenção/promoção e critérios restantes. Sprint01
aberta;02–05 não iniciadas; semCONCLUSAO.json. Handoff final local após o push.

## Registro do incremento — retomada ciclo 8

Atualização: build herdado dfe496c terminou exit0/gate true, hash778dd027c11007d0abab93030cfa4e9dba4ed576d6ef8f7f094dec67bf427635.
Worker7 encerrou candidato e confirmou cinco vínculos, cinco acessos e quinze
eventos sem skip/retry/flaky, mais retomada real da fila e três ativações únicas.
Revisão visual encontrou seletor exibindo ADMINISTRADOR para modelo COZINHA;
essa apresentação NÃO está aprovada. Vermelho Angular real reproduzido e seleção
por opção corrigida em equipe/matriz/convites. Probes Chromium/Firefox/WebKit,
typecheck e regressões locais passaram; E2E corrigido ainda pendente. Revisão
independente adicional recusada pelo limite operacional de subagentes.

Novo build durável e9d23d93c87010366f4bcd6a3a328ca4150d1b63 iniciou após término
do predecessor. Worker8 aguarda gate e executa restore/aplicação e S01-UI36–40.
Não contém correção posterior dos seletores; não interromper nem repetir.
Tentativa de parar somente worker em espera foi bloqueada pelo executor;
não houve parada nem contorno. CI e9d23d9 e519a283 aprovada nos dois checks.
Sem resultado novo de restore/E2E observado neste registro. [Detalhes](evidencias/sprint-01-retomada-ciclo-8.md).

Build herdado dfe496c preservado, backend consolidou 165 testes sem falha/erro/skip;
gate final e worker E2E ainda em recolhimento. CI head58d89d1 aprovada nos dois
checks. Hml449ce3c UP/PID41392 conferida, sem deploy ou migration. Registro local
de encerramento do ciclo7 preservado abaixo. completion-rejected.json ausente.

Incremento atual: probe opcional de aplicação sobre cluster restaurado isolado,
com opt-in runtime somente test/rm_test_app em loopback55433. Comandos privilegiados
mantêm allowlist55432. Vermelho de conexão recusada reproduzido; dois testes unitários
Java passaram após correção. Uma tentativa intermediária falhou compilação por
consumidor do construtor, corrigido. 54 testes Python passaram; não são ensaio
HTTP de restore. Revisão independente apontou cwd/captura incompatíveis, negativo
de filial inexistente e escopo excessivo das evidências; corrigidos antes de publicar.

Probe copia configuração privada/certificado e prova login, isolamento e restart;
JWT/outbox criados após restore NÃO provam recuperação de tokens/mensagens anteriores
ao backup. Ensaio real, build novo, manutenção/migrations/hml e jornadas restantes
continuam pendentes. Sprint01 aberta;02–05 não iniciadas. Sem merge/CONCLUSAO.json.

## Encerramento — retomada ciclo 7, 2026-11-04

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado recebido após
inspecionar o build ainda ativo; depois somente gravações obrigatórias de handoff.
Nenhum build/worker foi interrompido ou repetido para encerrar esta chamada.

Head publicado `58d89d1e36fd6cb83deb566c0e12df429fd5c673`, remoto e PR #3
OPEN/draft/base main/head/corpo relidos. Incremento funcional dfe496c: ambos
checks CI aprovados, 165 backend/50 Python sem falha/erro/skip. CI do head
documental 58d89d1 ainda estava em execução na última consulta; não transferir
aprovação entre SHAs. Sem merge/deploy/CONCLUSAO.json.

Build local dfe496c permanece independente, sem resultado consolidado observado.
Última inspeção real encontrou JVM em BCrypt, dentro de AcessosTest, não parada
por este agente. XML parcial somava dezenove casos completos; NÃO é total/gate
aprovado. Worker finito de validação permanece aguardando o build, com SHA/job
fixos, locks, manifesto e resultados privados. STATUS privado contém caminhos,
unidades e PIDs. Recolher primeiro; não iniciar nova suíte/migration/build.

Restore de banco passou conforme evidência abaixo; cluster isolado parado e
dump 0600 conferidos. Identidades SQL dev/test/hml relidas separadas em loopback.
Último health hml observado UP/449ce3c, sem alteração de release. ACESSO.md existe
0600 e não foi alterado. Relatório privado navegável e checkpoint estruturado
foram gerados às 18:43:56Z, explicitamente com build não consolidado.

E2E novo S01-UI35/UI04/eventos e retomada do UUID da fila AINDA sem resultado
consolidado observado. Depois de recolher/corrigir, prosseguir manutenção,
aplicação restaurada, gates integrados e demais critérios Sprint01. Guardas
hml do provisionador/runner continuam recusando esse ambiente deliberadamente;
restore somente de banco não as libera. Sprints02–05 não iniciadas.
Este handoff final é local posterior ao push; preservar.

## Registro do incremento — ciclo 7

Missão não concluída. Workers herdados recolhidos: eventos aprovou quinze
combinações; S01-UI04 aprovou duas/falhou três. Trace confirma resposta sem espera
e prazo total esgotado; corrigidos sincronização HTTP e orçamento da jornada,
sem retry ou remoção de assertivas. Reexecução ainda pendente neste registro.

Revisão independente detectou revogação de funcionário bloqueada por vínculo
inativo e pausa ausente na interrupção da fila. Vermelhos reproduzidos;
backend corrigido passou quatro regressões PostgreSQL, incluindo login simultâneo
e revogação de ambas as sessões. UI mostra, remove e restaura vínculos inativos;
S01-UI35 escrito, E2E novo ainda pendente. Pausa prévia cobre execução/read-back
incertos e SIGTERM; testes Python e lógica frontend executados.

Novo ensaio de banco executado de verdade: snapshot exportado, pg_dump e restore
em cluster separado sem TCP, 1197 tabelas/11922 linhas, 71 empresas ativas ou
suspensas (70 com usuários/unidades), conteúdo e metadados equivalentes.
Tempo total 36,346s; restore/verificação 24,321s. Falhas anteriores preservadas:
limite de locks privado, parsing JSON e representação de constraints/ACL.
Não cobre mídia/chaves/aplicação restaurada nem libera deploy/migration hml.

Fila herdada despachou três UUIDs via timer/Java: dois concluídos e falha injetada
no segundo, conforme esperado. Runner falhou ao parar timer transitório já
removido; constraint foi limpa. Retomada do UUID falho ainda pendente; não
confundir lote observado com aprovação integral. Hml fundação preservada.

Publicado `dfe496cd450044cb6e35d390443913944f1dff97`; remoto/PR head relidos.
CI aprovada nos dois runs; log confirma 165 backend/50 Python sem falha/erro/skip.
Build local identificado e worker E2E finito em execução independente; não
repetir nem interromper. E2E aguarda gate e faz S01-UI35/UI04/eventos e retomada
do UUID da fila. Sem aprovação futura presumida. [Evidência](evidencias/sprint-01-retomada-ciclo-7.md).
PR #3 draft, sem merge. Depois: manutenção e demais critérios; 02–05 não iniciadas.

## Registro herdado — encerramento ciclo 6

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado recebido depois
da consulta de 17:57:16Z; após o aviso, somente gravações obrigatórias de handoff.
Não foi iniciado outro coordenador, nem repetido/interrompido o build herdado.

Publicado e remoto/PR relidos: `02e694d9dbdb7fc3bf2078126305d77e8de07372`.
PR #3 OPEN/draft/base main, corpo atualizado e relido. CI do `5f15836` aprovada
nos dois runs; log confirma 163 backend e 43 Python, sem falha/erro/skip. CI do
head posterior ainda não consolidada; não transferir aprovação entre SHAs.

Worker E2E inicial terminou às 17:56:15Z, exit 1: eventos dez aprovações/cinco
falhas, convites quinze aprovadas, identidade 43 aprovadas/duas falhas e SaaS
quinze aprovadas. Nenhum retry/skip/flaky; falhas não foram apagadas. Correções
de seletores/sincronização/captura publicadas. Captura mobile de convites revisada.

Workers predeterminados seguem independentes: reexecução de eventos e ensaio
real da fila; depois S01-UI04 nos cinco projetos. Às 17:57:16Z, o primeiro estava
em readiness e o segundo aguardava; nenhum resultado novo consolidado. Não
interromper nem duplicar: conferir unidades/PIDs/manifests/resultados antes de
outra suíte, build ou migration. STATUS privado contém caminhos e limpeza de
constraint exclusiva de teste, caso o ensaio precise de recuperação.

Fila implementada e testes/guardas verificadas, mas despacho Java/timer ainda
sem resultado observado neste encerramento. Não chamar fixture unitária ou
recusa de lock de aprovação operacional. Hml preservada em 449ce3c, health UP
na última verificação; sem deploy/reinício/migration. Sem merge/CONCLUSAO.json.

Relatório privado navegável gerado antes da consolidação SaaS; handoff distingue
esse snapshot dos resultados posteriores. Estes registros finais são locais,
posteriores ao push. Próximo: recolher workers sem repetir, corrigir falhas,
completar manutenção/backup/restore e critérios restantes. Sprint01 aberta;
02–05 não iniciadas. Nenhum critério pendente convertido em aprovação.

## Retomada ciclo 6 — 2026-11-04

Build herdado de `dee85d3` recolhido sem repetição: exit 0/gate true, hash
`8c70f3e21bc1352210c2d5a8b9fac26b41e51036eb5f751dcb1ff3a2a750780e`.
Worker E2E terminou com falha antes de executar cenários: configuração de eventos
importava a guarda de identidade e recusava seu próprio host. Corrigida derivação
direta da configuração base, com origem de eventos restrita e prontidão preservada.
Revisão independente detectou mock incorreto no teste de configuração; corrigido
para carregar a configuração base real. Teste e descoberta Playwright passaram,
sem equivaler à execução dos quinze cenários. Homologação 449ce3c saudável e
preservada; PR #3 OPEN/draft, sem merge. Próximo: reexecutar E2E no JAR já aprovado
com fonte de testes identificada, implementar fila operacional e critérios restantes.

Incremento do ciclo 6: despacho limitado da fila por CLI real, com guardas de
artefato/migrations, read-back, resultados privados, pausa técnica e tratamento
de término. Revisão independente encontrou três falhas operacionais corrigidas;
43 testes Python e typecheck passaram. Segunda revisão das correções não pôde
ser delegada por limite operacional de subagentes; diff/retestes locais não
foram apresentados como nova revisão independente. Ensaio nativo da fila ainda
pendente. [Evidências e limites](evidencias/sprint-01-retomada-ciclo-6.md).

E2E no JAR herdado: convites passou quinze combinações, viewport real e captura
mobile revisados. Eventos teve dez aprovações/cinco falhas por seletor de label
ambíguo; correção exata mantém assertivas, reexecução pendente. Identidade/SaaS
continuam em worker próprio; não duplicar suíte. Nenhum build novo necessário
para scripts/testes sem mudança na fonte principal do JAR.

## Encerramento — retomada ciclo 5, 2026-11-04

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado recebido após
consulta de 17:09:59Z; depois somente gravações obrigatórias de handoff.

Publicado: `dee85d3cd9455622ba35e8ee5d147c60e1858fe8`. PR #3 OPEN/draft,
base main e head remoto relidos. CI dos dois runs aprovada; 163 backend sem
falha/erro/skip. Localmente, AcessosTest terminou com 19 testes aprovados,
incluindo os sete cenários de eventos; XML e nomes conferidos. Isso NÃO é
resultado consolidado do build inteiro.

Build independente continua sem result.json na consulta de 17:09:59Z; não foi
interrompido nem repetido. Worker E2E próprio foi iniciado, com manifesto/PID,
para aguardar gate/hash e executar eventos/convites/identidade/plataforma.
Nenhum resultado E2E novo consolidado neste encerramento. Conferir unidades,
job/resultados/logs e candidato ANTES de novo build/suíte/migration. Não usar
JAR herdado V11 contra rm_test migrado para V12. STATUS privado contém caminhos.

Última verificação hml 17:05:24Z: 449ce3c, health UP/PID41392. Sem deploy,
reinício ou migration de hml; sem merge. Checkpoint/evidência/cobertura finais
permanecem locais posteriores ao push; preservar. Relatório privado navegável
contém snapshot verificável de 16:58Z; handoff final separado distingue dados
observados depois, sem inventar resultado futuro. Sem CONCLUSAO.json.

Próximo passo: recolher build/E2E duráveis sem repetir; corrigir falhas e revisar
capturas, inclusive convites com viewport real. Prosseguir fila operacional,
manutenção/backup/restore e critérios restantes. Sprint01 aberta;02–05 não
iniciadas. Nenhum critério pendente foi convertido em aprovação.

## Registro intermediário — retomada ciclo 5, 2026-11-04

Publicado e remoto/PR relidos: `dee85d3cd9455622ba35e8ee5d147c60e1858fe8`,
PR #3 OPEN/draft/base main. Dois checks CI success, runs 41871742353/41871726704;
log conferido: 163 backend, zero falhas/erros/skip, incluindo as duas provas
adicionais de eventos. Build local independente ainda em execução; não equivale
ao gate local. Worker E2E próprio aguarda seu resultado e executará eventos,
convites, identidade e plataforma, sem deploy. Consultar manifests/unidades
antes de outro build/suíte/migration; não repetir trabalho durável em andamento.

Missão não concluída. Build/E2E herdados de 31cda03 terminaram exit 0; candidato
herdado encerrado antes da migration V12. Homologação segue preservada em 449ce3c.
Correção visual bd30b09 revisada independentemente; E2E com viewport correta ainda
pendente, sem transferir aprovação do artefato anterior.

Novo incremento de produto: eventos cadastrais de unidade atômicos, cursor local,
ação delegável e polling Angular, com limpeza/revalidação por sessão e unidade.
Revisão independente encontrou corridas remanescentes de autenticação assíncrona;
reproduzidas e corrigidas nos serviços empresarial/SaaS. Testes e contratos novos
na [evidência](evidencias/sprint-01-retomada-ciclo-5.md); cinco testes PostgreSQL
focados e seis JS passaram. Duas provas adicionais PostgreSQL aguardam o build
integrado local. Typecheck passou. Na gravação inicial, build/CI/E2E estavam
pendentes; atualização de CI confirmada acima, sem transferir gate ao build local.

Próximo passo: consolidar testes focados e adicionais de concorrência/isolamento,
publicar incremento revisado, build identificado e E2E de eventos/convites mais
regressões afetadas. Fila operacional/backup/restore e demais critérios Sprint01
permanecem pendentes;02–05 não iniciadas. Sem CONCLUSAO.json.

## Encerramento — retomada ciclo 4, 2026-11-04

Missão NÃO concluída. Aviso efetivo do executor de orçamento quase esgotado
recebido após consulta de 16:18:52Z; depois somente gravação de handoff.

Publicado e remoto/PR relidos: `bd30b09e7faa4cacf302baf478c8745cfd3a7f9b`,
PR #3 OPEN/draft/base main. Corpo atualizado e relido; CI desse SHA ainda
QUEUED na última consulta. Sem merge/deploy. Correção visual posterior ao
`31cda03` não está no build em execução; não transferir seu gate para o head.

Build nativo independente do `31cda03cee98829384a467511fc9cf5c241a6e83`
permanece em execução, PID observado 219046. Último log contém classes concluídas
sem falhas, mas não existe resultado/gate consolidado: NÃO declarar build aprovado.
Worker `restaurant-manager-e2e.service`, PID observado 219715, aguarda o resultado
antes de iniciar candidato e suítes provisionamento/SaaS/estado. Não foi outro
coordenador nem houve interrupção deliberada. Próximo ciclo DEVE reconciliar
unidades, job/resultados/logs e candidato antes de iniciar build/suíte/migration.

Última verificação hml 16:18:52Z: 449ce3c/health UP/PID41392; sem alteração.
Relatório privado `restart4-report.html` e checkpoint estruturado foram gerados
com resultados reais e pendências. STATUS privado contém os caminhos completos.
Este handoff é local posterior ao push; preservar. Sem CONCLUSAO.json.

Próximo passo: recolher o build e E2E duráveis existentes SEM repetir; corrigir
eventuais falhas. Depois revisar e validar o head com correção visual, executar
convites e regressões com largura de viewport configurada. Continuar fila
operacional, eventos/projeções e manutenção/backup/restore. Sprint01 aberta;
02–05 não iniciadas. Nenhum critério pendente foi convertido em aprovação.

## Registro intermediário — retomada ciclo 4, 2026-11-04

Missão não concluída. Worker herdado e039dc2 terminou exit 0 e foi reconciliado:
estado comercial, SaaS e convites aprovados nos cinco projetos, quinze combinações
por suíte, sem retry/skip/flaky. Candidato encerrou; não houve repetição do build.
Hml conferida saudável no 449ce3c; sem deploy/reinício/migração.

Novo incremento real: solicitação SaaS de provisionamento, consulta/listagem,
retomada versionada e UI; worker privilegiado CLI por UUID, sem DDL no HTTP.
Duas revisões independentes; achados reproduzidos e corrigidos. Nove testes
PostgreSQL e dois testes focados de lógica frontend passaram; typecheck aprovado.
[Evidência](evidencias/sprint-01-retomada-ciclo-4.md). Build/CI/E2E novos pendentes
nesta gravação; PR #3 continua draft, sem merge. Não existe timer da fila instalado.

Próximo passo: publicar incremento revisado, build identificado independente e
E2E S01-UI29–31 com worker real, depois regressões afetadas. Não usar JAR e039dc2
contra public V6. Continuar eventos/projeções e gate de manutenção/backup/restore.
Sprint01 aberta;02–05 não iniciadas. Sem CONCLUSAO.json.

### Publicação e descoberta visual — ciclo 4

Incremento `31cda03cee98829384a467511fc9cf5c241a6e83` publicado; remoto e PR #3
OPEN/draft/base main relidos. Build independente preservado em andamento; E2E
durável aguarda seu resultado antes de adquirir lock e iniciar candidato. CI
ainda estava queued na consulta de 16:15Z, sem aprovação presumida.

Inspeção visual encontrou overflow no botão de convites da captura herdada.
Correção CSS e doze assertivas de largura são posteriores ao 31cda03 e NÃO estão
em seu artefato. Probe de layout isolado reproduziu 1687px e passou a360px;
typecheck passou. Não chamar isso de reexecução E2E. Registros anteriores de
sucesso funcional não aprovam a responsividade falha. Não repetir/interromper o
build atual para incorporar essa correção; consolidar primeiro seus resultados.

## Encerramento — retomada ciclo 3, 2026-11-04

Missão NÃO concluída. Aviso efetivo de orçamento quase esgotado recebido depois
da consulta de 15:30:40Z; após o aviso, somente gravação de handoff. Build e CI
do e039dc2 aprovados conforme registro abaixo. Nenhum E2E novo consolidado antes
do aviso; não inferir aprovação a partir do início do candidato.

O worker nativo de E2E permanece independente, sem interrupção deliberada:
`restaurant-manager-e2e.service`, PID observado 206684; candidato próprio 206695,
health UP em loopback na última consulta. Lock exclusivo de E2E e lock de
build/deploy recusaram aquisição concorrente real. O próximo ciclo DEVE recolher
resultado/log/manifesto privados e conferir unidade/processos ANTES de iniciar
outra suíte, migrar banco ou reconstruir. O worker executa somente as suítes
predeterminadas e encerra seu candidato; não é outro coordenador nem faz deploy.

Publicado: `e039dc2bc3e02c4d046257c94233d7ea065e59a5`, PR #3 OPEN/draft/base main,
remoto relido. Checkpoint/evidência finais locais posteriores ao push; preservar.
Corpo do PR foi atualizado antes de concluir build/CI e ainda os descreve em
execução. Atualizar após recolher E2E. Hml permanece na fundação 449ce3c, sem
reinício/deploy/migração; não houve nova verificação após o aviso.

Próximo trabalho concreto: recolher as suítes estado-empresa/SaaS/convites do
JAR aprovado sem repetir build, corrigir falhas e executar regressões restantes;
seguir provisionamento HTTP/eventos/projeções e manutenção/backup/restore.
Sprint01 aberta;02–05 não iniciadas. Sem CONCLUSAO.json. STATUS privado contém
job, comandos, processos e limites precisos; relatório privado desta rodada
registra somente resultados já observados, não o resultado futuro do worker.

## Registro intermediário — retomada ciclo 3

Missão não concluída. Base f00137f e CI/PR #3 draft conferidos; documentos locais
herdados preservados. JAR herdado reutilizado, sem reconstrução. E2E SaaS teve
doze aprovações/três falhas nos quinze cenários: duas mensagens WebKit mascaradas
pelo indicador de rede, corrigidas; Firefox sem resposta de login ainda pendente
de diagnóstico/reexecução. Candidato herdado encerrado antes de V5 pública.

Novo incremento: consulta exata, reautenticação e suspensão/reativação SaaS com
versão, motivo e auditoria atômica; contexto SUSPENSO preserva acesso empresarial.
Revisão independente apontou cartão desatualizado após reconciliação; vermelho
reproduzido e correção aplicada. 25 testes focados aprovados, XML sem falhas,
erros ou skip; typecheck aprovado. Build/CI/E2E novos pendentes neste registro.
[Detalhes](evidencias/sprint-01-retomada-ciclo-3.md).

Hml verificada em 449ce3c/health UP, sem deploy/migração/reinício. Não há pedidos
nem gate de admissão de vendas entregue. Provisionamento HTTP/eventos/projeções,
manutenção/backup/restore e critérios restantes continuam pendentes; 02–05 não
iniciadas. Próximo passo: publicar incremento revisado, build independente e
E2E S01-UI26–28/SaaS/convites no candidato imutável. Sem CONCLUSAO.json.

Incremento publicado e remoto/PR relidos: `e039dc2bc3e02c4d046257c94233d7ea065e59a5`.
CI runs 41855643192/41855632008 success no SHA exato; log confirma 147 backend.
Build local independente terminou em 2026-11-04T15:28:43Z, exit 0/gate true,
147 backend sem falhas/erros/skip e 26 Python; frontend/auditorias aprovados.
Hash `33a5dc2edd61b9d2f7db3fcdaa497af70218159866553fbd0636146c02c51b01`.
Não reconstruir este artefato para alterações documentais. E2E está em worker
nativo próprio, serializado após build, com manifesto/log/resultado privados;
consultar unidade/processos antes de outra suíte. Ainda sem aprovação E2E neste
registro. Não é outro coordenador e não promove o release.

## Encerramento — retomada ciclo 2, 2026-11-04

Missão NÃO concluída. Aviso efetivo do executor de orçamento quase esgotado
recebido após a consulta de 14:43:34Z. Depois disso, somente encerramento seguro
e handoff. Runner SaaS e candidato próprios foram encerrados pela ferramenta;
nenhum resultado E2E SaaS consolidado/aprovado. Conferir manifesto/PID/listener
na retomada antes de reutilizar porta; a última saída apenas aguardava readiness.

Commit publicado e remoto/PR relidos: `f00137fc9f77533be2e5263e95d448d87b4a2ed6`.
PR #3 OPEN/draft; ambos os checks CI success. Build local independente exit0/gate
true, 138 backend sem falhas/erros/skip, 26 Python e frontend/auditorias aprovados;
hash `e506684145ab225cf9cdf4f15bf7f7630137ece155e92241cf7b72341c8fa399`.
NÃO repetir build: job/artefato privado imutável disponíveis. Operador fictício
foi criado e relido em rm_test; fixture privada existe, não repetir seed cegamente.

Verificação herdada passou quinze combinações; convites quatorze/uma falha,
correção publicada, reexecução ainda pendente. SaaS teve duas falhas de projeto
identificadas na revisão, reproduzidas e corrigidas; 29 testes focados aprovados.
Demais regressões integradas não executadas. Última verificação hml: 449ce3c,
health UP/PID41392, sem deploy/restart/migração; não houve releitura após aviso.
Checkpoint final local posterior ao push. Próximo passo: E2E no JAR f00137f já
aprovado, revisar/corrigir resultados, prosseguir provisionamento/suspensão HTTP,
eventos/projeções e manutenção/backup/restore. Sprint01 aberta;02–05 não iniciadas.
Sem CONCLUSAO.json. Detalhes, fixture e comandos no STATUS privado do ciclo 2.

## Registro intermediário — retomada ciclo 2

Missão não concluída. Fontes/estado real reconciliados, build 543d440 reutilizado
sem reconstrução: 129 backend aprovados e gate/hash conferidos. Verificação
S01-UI20–22 passou quinze combinações; captura mobile revisada. Convites passaram
quatorze e falharam uma combinação Firefox na sincronização do login (HTTP 200
em cerca de oito segundos); teste corrigido, reexecução pendente. Demais suítes
herdadas não executadas nesta rodada, pois runner parou na falha. Candidato antigo
encerrado antes da nova migration public. Hml 449ce3c saudável e preservada.

Novo incremento real: identidade SaaS isolada, consulta de empresas e UI. Duas
revisões independentes neste ciclo (verificação herdada e SaaS). Achados SaaS
reproduzidos: FOR SHARE sem privilégio e reativação sem revogação durável. V4 e
regressão corrigem; 29 testes focados aprovados, sem falhas/erros/skip; typecheck
aplicação/E2E aprovado após remover import indisponível, sem dependência nova. Não atribuir
evidências herdadas ao artefato novo. [Detalhes](evidencias/sprint-01-retomada-ciclo-2.md).
PR #3 continua draft; sem merge/deploy. Provisionamento/suspensão HTTP, eventos,
projeções, manutenção/backup/restore e demais critérios pendentes; 02–05 abertas.

Incremento publicado: `f00137fc9f77533be2e5263e95d448d87b4a2ed6`, remoto/PR relidos.
Dois checks CI success, runs 41848026109/41848018333; log confirmou 138 testes
backend sem falhas/erros/skip. Build local independente terminou exit 0/gate true
em 2026-11-04T14:41:06Z, hash
`e506684145ab225cf9cdf4f15bf7f7630137ece155e92241cf7b72341c8fa399`.
A espera da ferramenta expirou aos 420 segundos, mas não interrompeu o worker;
resultado durável foi recolhido, sem repetir build. E2E novo ainda pendente aqui.

## Encerramento da retomada — ciclo 1, 2026-11-04

Missão NÃO concluída. Aviso efetivo do executor de orçamento quase esgotado
recebido ao recolher o segundo build; após isso, somente encerramento seguro e
handoff. Runner da nova validação encerrado pela ferramenta; dez contas fictícias
de verificação foram preparadas, mas nenhum E2E novo foi consolidado/aprovado.
Conferir processos/manifesto do candidato na retomada antes de reutilizar a porta.

Publicado e remoto/PR relidos: `543d440fb35fa1442cd0b681bab3a37aa41295e0`, PR #3
OPEN/draft/base main. Build independente desse SHA terminou exit 0/gate true em
2026-11-04T13:56:19Z; hash
`d19cfb078805f270ea092706ffb3513276a83e116f3ad4fc44aef16cd5e4985f`.
Não repetir o build: resultado, gate e artefato imutável estão no job privado.
CI runs 41840935866 e 41840925360 success; log do primeiro confirmou 129 testes
backend sem falhas/erros/ignorados. XML local completo do novo build não foi
reconsolidado após o aviso; os quatorze focados locais já estavam conferidos.

Convites anteriores: treze aprovações/duas falhas, correção de sincronização
publicada, reexecução pendente. Verificação preexistente: API/Angular/V11 e dez
testes novos implementados; E2E S01-UI20–22 pendente, assim como regressão integrada
do candidato. Revisão independente do último incremento continua bloqueada pelo
limite desta chamada, sem aprovação substituta. Sprint 01 aberta; 02–05 não iniciadas.

Última verificação de hml antes do aviso: SHA
`449ce3ccf941c73b34ac15a4754183c147f91aaa`, health UP/PID41392. Sem deploy,
reinício ou migração hml. Checkpoint final local posterior ao push; preservar.
Próximo passo: conferir candidato/fixture já criada, executar E2E do JAR V11
aprovado sem reconstruí-lo, revisar captura e corrigir falhas; então continuar
SaaS/suspensão/eventos/projeções e manutenção/backup/restore. Sem CONCLUSAO.json.

## Retomada autorizada — ciclo 1 reiniciado, 2026-11-04

Missão não concluída. Git/PR #3 draft e os dois checks CI do `c3233db` conferidos;
checkpoint herdado preservado abaixo. O build privado desse SHA falhou por
`KeyError: TMPDIR`; não existe aprovação local desse job. Corrigida propagação
explícita de scratch/PATH/RM_HOME ao systemd, sem repassar ambiente completo.
Teste reproduziu a ausência do argumento antes da correção. Revisão independente
identificou ausência de validação de privacidade do scratch, também corrigida.
Build real e E2E ainda pendentes neste registro. Homologação conferida saudável no
SHA `449ce3ccf941c73b34ac15a4754183c147f91aaa`, sem deploy/reinício.

Atualização do incremento: build systemd de `d3763addb3a121728113bcec2f794a270966c240`
aprovado, 119 backend e 26 Python; hash
`11adb0784f12a0222a5e4e812b147d86cb73cdddabc37f10ccb5d57b745cf505`.
Recusa concorrente e ambiente efetivo do worker conferidos. PR #3 draft/head e
dois checks CI desse SHA verificados. E2E convites no candidato HTTPS V10: treze
aprovações/duas falhas de sincronização da reautenticação; teste corrigido para
aguardar resposta real 204, reexecução pendente. Candidato encerrado antes de V11.

Implementada verificação de e-mail de conta preexistente, com API/Angular/V11,
captura cifrada e finalidade distinta. Vermelho real 403 versus 202. Dez testes
novos e quatro de proteção/captura aprovados; typecheck passou. Build/E2E desse
incremento pendentes. Revisão independente solicitada, mas bloqueada pelo limite
de subagentes desta chamada; revisão local não encerra esse gate. Não mesclar PR.
[Evidência e limites](evidencias/sprint-01-retomada-ciclo-1.md).

## Encerramento do ciclo 12 — 2026-11-04

Missão NÃO concluída. Implementado runner de build independente da sessão em
`scripts/durable_build.py`: clone privado destacado, unidade systemd exclusiva,
locks, identidade PID/início/SHA, log, resultado e verificação do gate/hash. Revisão
independente somente leitura realizada. Limitações registradas no runbook:
promoção pelo deploy atual não integrada; interrupção abrupta pode deixar resultado
ausente e requer reconciliação; nenhuma garantia contra queda de energia.

Testes Python: 24 aprovados, incluindo cinco métodos novos do runner e subcasos
de SHA/hash/checks divergentes. Fixtures unitárias não são releases. Sintaxe Bash,
scanner de 197 arquivos e diff aprovados. Primeira tentativa de clone recusou
wrapper Windows por normalização CRLF; corrigida preservação dos bytes no clone
privado, sem ignorar mudanças de conteúdo. Commits `618e029` e `c3233db` criados;
push da branch existente retornou sucesso. Após aviso de orçamento, SHA remoto,
metadados do PR e CI do novo SHA NÃO foram relidos. PR #3 era OPEN/draft na retomada;
CI do incremento anterior `51cd2d0` estava aprovada nos dois runs consultados.

Runner real iniciado pelo systemd para `c3233db99acf8cf9ada9dd926924690cea7274dd`.
Última consulta imediata retornou unidade inactive/MainPID=0; resultado/log do job
NÃO consolidados antes do aviso de orçamento. Não afirmar build aprovado nem
continuidade comprovada por esse lançamento. Próximo ciclo DEVE ler
`builds/latest.json`, request/running/result/log privados e reconciliar a unidade
antes de iniciar outro build. A primeira tentativa deixou clone privado sem job
iniciado; não confundir com a segunda. Nenhum E2E novo, candidato ou deploy.

XML herdados conferidos: ConvitesTest 12, CadastroClienteTest 14 e RecuperacaoTest
12, sem falhas/erros/skip, relativos à rodada focada anterior. Não constituem gate
integrado deste SHA. SQL dev/test/hml confirmou identidades separadas e loopback.
Homologação verificada na retomada: `449ce3ccf941c73b34ac15a4754183c147f91aaa`,
health UP/PID 41392; sem reinício/migração/deploy neste ciclo. Não houve nova
verificação final após o aviso. completion-rejected.json ausente; sem CONCLUSAO.json.

Próximo trabalho: recolher/corrigir o build durável, comprovar recusa concorrente
real e continuidade; executar convites e regressão integrada no candidato V10;
seguir critérios pendentes de verificação/SaaS/suspensão/eventos/projeções e
manutenção/backup/restore. Sprint 01 aberta; 02–05 não iniciadas. Checkpoint final
permanece local posterior ao push e deve ser preservado.

## Encerramento do ciclo 11 — 2026-11-04

Missão NÃO concluída. O executor avisou orçamento efetivo quase esgotado após preparar o script privado de empacotamento do candidato de teste. Depois disso, somente encerramento seguro e handoff. Nenhum empacotamento/candidato novo ou E2E de convites foi iniciado.

Incremento publicado: `51cd2d053fb50ca5528c842423c74884351cab12`, branch `hermes/sprint-01-identidade-acessos`, PR #3 OPEN/draft, base main; SHA remoto e metadados do PR relidos após push. CI do novo SHA ainda NÃO conferida; não transferir aprovação da CI anterior. Sem merge adicional.

Vermelho da corrida revogação/expurgo reproduziu hash restaurado, com falha esperado um registro limpo e observado zero. Corrigido com lock da linha depois da política empresarial. Rodada local `ConvitesTest,CadastroClienteTest,RecuperacaoTest` seguida de typecheck terminou exit 0; no encerramento, a ferramenta respondeu `already_exited`, não houve interrupção dessa rodada. Log já observado confirmava doze testes de convites e quatorze de cadastro sem falhas/erros/skip. XML/contagem final da recuperação não foram consolidados após o aviso; não inventar total integrado. Scanner de 195 arquivos e diff passaram antes do commit.

Não há build-gate/hash novo do 51cd2d0. Script privado preparado permite empacotar candidato exclusivo de testes, explicitamente SEM gate de release; NÃO foi executado. Build completo identificado continua pendente, assim como S01-UI17–19 e regressão completa corrigida. Candidato herdado foi encerrado antes de V10; nenhum novo servidor iniciado. Homologação permanece no último release saudável, sem deploy/reinício/migração neste ciclo. Última verificação foi na retomada, não após o aviso final.

Retomada: conferir Git/processos/bancos, preservar estes documentos locais finais; consolidar XML/logs da rodada focada, conferir CI do 51cd2d0 e atualizar corpo do PR (ainda herdado). Executar build identificado completo de checkout limpo; novo candidato HTTPS/rm_test compatível com V10; rodar convites e regressões com cobertura exata por projeto e revisão visual. Não usar JAR V9 contra V10. Verificação de funcionários preexistentes, SaaS/suspensão/eventos/projeções, demais critérios e manutenção/backup/restore continuam pendentes. Sprint 01 aberta; 02–05 não iniciadas. Sem CONCLUSAO.json.

## Registro intermediário do ciclo 11

Missão NÃO concluída. Retomada reconciliou Git/PR, serviços e identidades SQL dev/test/hml. completion-rejected.json ausente. Registros herdados preservados em `8e4b1d328f02f96bf5b27033e6cad4979dc27a78`. Build identificado desse SHA passou: 107 testes backend sem falha/erro/skip, 19 Python, Angular/auditorias. Hash `b94cde1f9804263b434d516b8e140e8c2b2aa877974735fc3695ad787dff75cb`.

No candidato HTTPS/rm_test herdado, cadastro resultou em dezenove aprovações e uma falha WebKit S01-UI15; recuperação passou quinze combinações. A falha de cadastro verificava o alerta antes da conclusão da perda de resposta injetada. Snapshot ainda ocupado e screenshot posterior com alerta correto foram inspecionados. Correção sincroniza com `requestfailed`/resposta 502, sem afrouxar assertivas. Reexecução dos quatro cenários de cadastro em WebKit passou sem retry/skip/flaky. Não chamar essa parcela de matriz completa corrigida. Identidade herdada foi interrompida para priorizar incremento real; fundação desta rodada não executada. Candidato encerrado antes de V10.

Incremento em desenvolvimento: convites administrativos idempotentes, aceite verificado com código único, revogação, consulta exata, captura cifrada, UI e OpenAPI. Vermelho HTTP real 403 versus 200 reproduzido antes da implementação; primeira tentativa do probe teve timeout no login e não é evidência comportamental. Duas revisões independentes somente leitura; achado de corrida revogação/expurgo em reprodução. Testes novos/build/CI/E2E ainda não aprovados neste registro. Sem deploy/migração de hml: último release saudável continua `449ce3ccf941c73b34ac15a4754183c147f91aaa`.

Próximo passo: concluir testes de convites/expurgo e correções, typecheck e regressões; publicar incremento revisado no PR #3 draft, build identificado e E2E novo. Verificação de funcionários preexistentes, SaaS/suspensão/eventos/projeções, demais critérios e manutenção/backup/restore seguem pendentes. Sprint 01 aberta; 02–05 não iniciadas. Nenhum CONCLUSAO.json.

## Encerramento do ciclo 10 — 2026-11-04

Missão NÃO concluída. O executor emitiu aviso de orçamento efetivo quase esgotado durante o build local novo. Depois do aviso, somente encerramento seguro e gravação de handoff. Build próprio encerrado explicitamente pela ferramenta (`killed`); não é gate aprovado. Nenhum candidato do ciclo 10 foi copiado/iniciado, nem E2E positivo do cadastro executado.

Incremento publicado e remoto/PR relidos: `29441cf86106b4817db365f3a037bf247b73e9ea`, branch `hermes/sprint-01-identidade-acessos`, PR #3 OPEN/draft, base main. Dois runs CI `41818215855` e `41818223314` concluíram SUCCESS no SHA exato: cada um executou 107 testes backend, zero falhas/erros/skip, build Angular/backend e auditorias. Não somar conjuntos repetidos. Trinta testes focados locais e typecheck também aprovados antes do commit.

Build local novo interrompido; nenhum hash/gate novo confirmado. Recuperação quinze + fundação vinte combinações de navegador foram aprovadas neste ciclo somente no SHA herdado `76eeffa`, com artefato `d6efed247099ca8770958c3f27ec93f9a070087e1ad1d0884800486ee224282c`. S01-UI13–16 e regressões integradas do 29441cf permanecem pendentes. O vermelho de UI sobre o candidato antigo não é aprovação da UI nova.

Última verificação de hml antes do aviso: SHA `449ce3ccf941c73b34ac15a4754183c147f91aaa`, hash `d9b95b1e46b0a5f0baf8fc13a640a51b751fd1e04b3654e77295ad29f5980e77`, PID 41392, health UP. Sem deploy/reinício/migração de hml. V9 somente em rm_test. Relatório privado navegável produzido com resultados reais e links locais verificados; sem conclusão técnica artificial.

Retomada: conferir Git/processos/bancos e preservar estes registros finais locais; publicar documentação após checks, repetir build identificado completo de checkout limpo, verificar gate/hash e iniciar candidato HTTPS pelo runner privado do ciclo 10. Executar cadastro e regressões por projeto se necessário, sem chamar parcela de matriz completa. Não usar JAR V8 contra banco V9. Depois continuar convites/verificação de funcionários, SaaS/suspensão/eventos e demais critérios. Sprint 01 aberta; 02–05 não iniciadas; nenhum CONCLUSAO.json. Corpo do PR foi atualizado/relido antes da confirmação final da CI e ainda descreve CI/build em execução; atualizar na retomada.

## Registro intermediário do ciclo 10

Missão não concluída. Retomada conferiu Git, bancos/processos, PR #3 OPEN/draft e homologação. Documentos locais herdados preservados/publicados em `76eeffa5f9768bc667eeaec976c83bb00a78708d`. completion-rejected.json ausente. Build identificado desse SHA aprovado: 93 backend, 19 Python, frontend e auditorias; hash `d6efed247099ca8770958c3f27ec93f9a070087e1ad1d0884800486ee224282c`.

Candidato herdado HTTPS/rm_test validou quinze cenários de recuperação e vinte de fundação nos cinco projetos; agregação exata sem retry/skip/flaky. Captura mobile de recuperação revisada. Candidato encerrado antes de V9. Não atribuir esses resultados ao código novo. Hml permanece no SHA `449ce3ccf941c73b34ac15a4754183c147f91aaa`, health UP, sem deploy/reinício/migração.

Incremento atual: cadastro de cliente com prova de e-mail antes da criação/senha, outbox privada cifrada, códigos de finalidade própria, proteção transacional, UI e OpenAPI. Duas revisões independentes somente leitura; achados de limite depois do lock e erro HTTP 5xx/HTML tratados também na recuperação. Vermelhos de API/UI e contenção do limitador registrados. Rodada corrigida aprovada: 14 cadastro + 12 recuperação + 4 proteção/captura, trinta testes sem falhas/erros/skip. Typecheck aplicação/E2E, diff e scanner de 183 arquivos aprovados. [Evidência](evidencias/sprint-01-ciclo-10.md).

Próximo passo: publicar incremento revisado no PR draft; build identificado de checkout limpo; executar cadastro e regressões sobre novo candidato imutável. Runners privados do ciclo 10 preparados, não executados. Cadastro ainda não está em hml. Convites/verificação de funcionários, SaaS/suspensão/eventos, demais critérios de identidade e manutenção/backup/restore continuam pendentes. Sprint 01 aberta; 02–05 não iniciadas. Sem CONCLUSAO.json.

## Encerramento do ciclo 9 — 2026-11-04

Missão NÃO concluída. O executor avisou orçamento efetivo quase esgotado durante o build local. O processo próprio do build foi encerrado pela ferramenta (`killed`) para não deixar suíte concorrente na retomada. Depois do aviso, somente encerramento seguro e gravação de handoff; nenhum candidato novo foi iniciado.

Commit publicado e remoto/PR relidos: `7818ba626cfa94aafa7015d835111d818c84579c`, branch `hermes/sprint-01-identidade-acessos`, PR #3 OPEN/draft, base main. Primeiro push recebeu erro interno do GitHub; remoto conferido antes da segunda tentativa bem-sucedida. Dois runs CI `41813105884` e `41813113657` concluíram SUCCESS no SHA exato: cada um executou **93 testes backend**, zero falhas/erros/skip, build Angular/backend e auditorias. São duas execuções do mesmo conjunto, não 186 testes distintos.

Build local identificado foi interrompido e NÃO constitui aprovação; não há novo gate/hash local confirmado. Os quinze testes focados e quatro unitários da correção final passaram antes do commit, conforme evidência. E2E herdado de `589ea43` passou integralmente (45 identidade + 20 fundação), mas S01-UI10–12 e regressão integrada do novo SHA NÃO foram executados. Runners privados preparados; nenhum JAR `cycle9-candidate.jar` foi copiado/iniciado neste ciclo.

Última verificação de hml antes do aviso: SHA `449ce3ccf941c73b34ac15a4754183c147f91aaa`, hash `d9b95b1e46b0a5f0baf8fc13a640a51b751fd1e04b3654e77295ad29f5980e77`, PID 41392, health UP. Sem deploy/reinício/migration hml. V7/V8 somente em rm_test. Estes registros finais de checkpoint/evidência permanecem locais após o commit; preservá-los. Não houve novo commit/push após o aviso.

Retomada concreta: conferir processos/bancos/Git, preservar e publicar documentos finais após checks; repetir build local completo com checkout limpo, conferir gate/SHA/hash, iniciar candidato HTTPS e executar a nova matriz de recuperação mais regressões. Não reutilizar gate/JAR herdados V6 contra banco V8. Depois avançar cadastro/verificação/convites, SaaS/suspensão/eventos e demais critérios. Sprint 01 segue aberta; 02–05 não iniciadas. Sem CONCLUSAO.json.

## Registro intermediário do ciclo 9

Missão não concluída. A retomada reconciliou Git, PR #3 draft, bancos/processos e release hml saudável. completion-rejected.json ausente. O build herdado de `589ea43551727a95626cfe35bd8686da92a6ffcb` foi confirmado com 77 testes backend aprovados e hash `9ad019a9f72b208e7a101cb2cb297b12fc203fae7ee2a7065e457aa5f991cc2c`; E2E completo herdado aprovado: 45 identidade + 20 fundação, sem retries/skip/flaky. Candidato de teste foi encerrado antes das migrations do incremento seguinte; hml não foi alterada.

Novo trabalho na mesma branch/PR: recuperação de senha empresarial com captura privada cifrada/durável e UI Angular. V7/V8 somente em rm_test, dois revisores independentes somente leitura. Quinze testes focados passaram após corrigir achados reproduzidos; regressão adicional de payload NULL teve vermelho pertinente e quatro testes unitários aprovados após correção. Typecheck frontend/E2E, scanner documental e diff passaram. Build identificado, CI e nova suíte E2E ainda pendentes nesta gravação. [Detalhes e limitações](evidencias/sprint-01-ciclo-9.md).

Próximo passo: publicar incremento revisado no PR draft, build identificado e candidato HTTPS com captura privada; executar S01-UI10–12 nos cinco projetos. Não iniciar outra suíte pesada em paralelo nem reutilizar JAR V6 contra banco V8. Depois, prosseguir cadastro/verificação/convites/SaaS/suspensão/eventos, mantendo Sprint 01 aberta. Preservar hml fundação e completar manutenção/backup antes de promover migrations. AGENTS.md não foi editado: a ferramenta protegeu o arquivo sem aprovação interativa; autorização específica continua registrada nas fontes canônicas já atualizadas.

## Registro herdado preservado

## Encerramento do ciclo 8 — 2026-11-04

Missão NÃO concluída. Encerramento por aviso efetivo do executor logo após o término bem-sucedido do build; depois do aviso, somente gravação de handoff. Coordenador único, sem novo supervisor.

Branch `hermes/sprint-01-identidade-acessos`, commit publicado `589ea43551727a95626cfe35bd8686da92a6ffcb`. Push, SHA remoto e PR #3 OPEN/draft, base main, head conferidos por leitura. Corpo do PR atualizado e relido. Dois checks CI aprovados, runs 41806918815 e 41806926438. Main continua `fa9e595bd3bb3f1d768a279ac25ee03243c12fb9`; nenhum merge adicional. Sprint 01 parcial; 02–05 não iniciadas.

## Incremento publicado

- Rotação JWT herdada revisada, compilada e testada: ativa/anterior, `kid` estrito local, algoritmo fixo, sem fallback/busca externa e configuração sanitizada.
- Corrigida exigência de `iat` original; sua ausência era suprida pelo conversor da dependência. Vermelho reproduzido antes da correção.
- Retenção técnica de sessões/refresh/limitadores, migration V6, transações limitadas e locks; worker por tenant, paginação, contexto limpo após erro, recuperação de lotes e diagnóstico de backlog.
- Refresh/logout retornam credencial inválida quando a sessão desaparece após consulta do hash. Nenhuma chave real ou autenticação do Hermes alterada.
- Duas revisões independentes somente leitura. Achados de emissão ausente, limitação a um lote e diagnóstico sem tenant foram reproduzidos/corrigidos.

Alterações herdadas de README/runbook/evidências do ciclo 7 foram preservadas e publicadas. Este checkpoint final e a atualização final da evidência do ciclo 8 são locais posteriores ao commit, sem novo commit após o aviso do executor.

## Testes e build — resultados distintos

Suíte backend anterior à retenção: 66 aprovados. Primeira regressão focada JWT/retenção/autenticação: 27 aprovados. Rodada focada final: 21 aprovados (JWT 10, PostgreSQL retenção 6, coordenação worker 4 e regressão unitária de sessão removida 1). Zero falhas/erros/skip nas execuções aprovadas. Não somar essas rodadas como suíte integrada.

Uma tentativa anterior de backend foi interrompida por timeout de 240 segundos e foi refeita integralmente; não conta como aprovação. Vermelhos pertinentes e comandos estão nas evidências. 19 testes Python e typecheck aplicação/E2E passaram antes do build.

Build identificado `scripts/build-release.sh` do 589ea43 terminou exit 0, confirmado pela ferramenta de processos. O aviso final impediu releitura/consolidação do XML e do gate/hash: não inventar contagem final nem reutilizar hash de outro build. Conferir `build-gate.json`, artefato e log privados ao retomar.

E2E de identidade (45 casos) e fundação (20 casos) NÃO iniciados neste ciclo. Os runners privados estão preparados, mas candidato HTTPS não foi iniciado nem copiado/promovido. A suíte interrompida do ciclo 7 permanece sem aprovação completa. Não houve revisão visual nova neste ciclo.

## Homologação e processos

Última verificação realizada antes do aviso final por `scripts/verify-release.py`: SHA `449ce3ccf941c73b34ac15a4754183c147f91aaa`, hash `d9b95b1e46b0a5f0baf8fc13a640a51b751fd1e04b3654e77295ad29f5980e77`, health UP, PID 41392. Sem deploy/reinício/migration de hml; identidade ainda não está nesse release. Não houve nova verificação após o aviso.

PostgreSQL nativo exclusivo em loopback:55432; V6 aplicada somente em rm_test pelos testes, com identidade SQL verificada. Build e suítes próprias terminaram; nenhum servidor candidato foi iniciado. Serviços hml/PostgreSQL/supervisor preservados. Conferir processos ao retomar, sem matar desconhecidos.

## Próximo passo concreto

1. Reconciliar Git, working tree, processos, bancos, log e gate privados. Preservar estes arquivos locais e o último release hml saudável.
2. Consolidar resultado completo do build 589ea43 e conferir hash/SHA. Copiar o artefato imutável e iniciar o runner candidato privado, com HTTPS e identidade rm_test verificados. Não usar JAR do ciclo 7 contra banco com V6 sem conferir compatibilidade.
3. Executar integralmente os nove cenários de identidade nos cinco projetos e os quatro de fundação; runner privado preparado faz ambos sequencialmente. Agregador exige 45/20 combinações únicas sem erro/skip/flaky/retry, vinculadas ao SHA/hash. Revisar capturas reais.
4. Continuar APIs/telas SaaS, cadastro/verificação/recuperação/convites, suspensão/eventos/projeções, matriz por ação/perfil e OpenAPI restante. Ensaiar manutenção/backup/restore antes de migrations hml. Não mesclar Sprint 01 com critérios pendentes.
5. Sprints 02–05 e matriz T01–T28/X01–X15 seguem abertas. Retenção não equivale a política jurídica, teste de carga ou validação externa/piloto.

completion-rejected.json ausente no início; nenhum CONCLUSAO.json criado. Status detalhado e comandos executáveis ficam no registro privado da missão.
