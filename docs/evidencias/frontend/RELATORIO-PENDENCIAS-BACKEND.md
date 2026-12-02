# Pendências de backend do Editorial Bistrô

Revisão de 24/11/2026, sobre a `main` em `4c15787`. Os identificadores
`BE-01` a `BE-25` vêm do
[relatório original da PR #22](https://github.com/victormontibeller/restaurant-manager/blob/139ae793534f20adba04bde59aaf3bfe6b7de34a/docs/evidencias/frontend/RELATORIO-PENDENCIAS-BACKEND.md).
O frontend integrado está na [PR #23](https://github.com/victormontibeller/restaurant-manager/pull/23).
O estado atual foi conferido nos controladores, DTOs, contratos e consumidores
do projeto. As entregas abaixo são propostas para execução, sem calendário
definido. A homologação segue o [roadmap](../../13_ROADMAP.md).

## Situação dos 25 itens

| ID | Item | Situação na `main` | Trabalho restante |
| --- | --- | --- | --- |
| BE-01 | Identidade visual pública | Parcial. `GET /api/v1/restaurante` entrega o nome por empresa. A interface aceita logo, banner e slogan opcionais e tem valores de fallback. | Publicar esses campos no [contrato de restaurante](../../api/restaurante.yaml) em conjunto com BE-02. |
| BE-02 | Edição da marca | Pendente. Já existe [serviço de mídia do catálogo](../../api/midias.yaml). | Criar configuração versionada por empresa, com edição por administrador e mídia de marca isolada. |
| BE-03 | Leitura do perfil | Parcial. `GET /api/v1/me/perfil` já entrega nome, telefone, e-mail, verificação, perfil, data de cadastro, versão e unidades. | Definir a necessidade de CPF e preferências de e-mail. Usar a [API de perfil](../../api/identidade.yaml) se forem aprovados. |
| BE-04 | Edição do perfil | Parcial. `PUT /api/v1/me/perfil` salva nome e telefone com controle otimista. | Tratar CPF e preferências no mesmo contrato de perfil, conforme a decisão de BE-03. |
| BE-05 | Verificação e reenvio de e-mail | Parcial. A [verificação por código](../../api/verificacao.yaml) já permite solicitar por e-mail e confirmar o código. Sessões existentes leem o indicador atualizado. | Ligar o reenvio autenticado à conta da sessão e oferecer a confirmação em Minha conta, reutilizando o fluxo existente. |
| BE-06 | Troca de senha autenticada | Pendente. A [recuperação de senha](../../api/recuperacao.yaml) está disponível por código. | Oferecer troca com confirmação da senha atual e definir o tratamento da sessão corrente. |
| BE-07 | Encerrar outras sessões | Pendente. O logout encerra a sessão corrente. | Revogar as demais sessões da conta na empresa e manter a corrente. |
| BE-08 | Autoexclusão de conta | Aguarda decisão. O projeto possui retenção técnica de sessões e códigos. | Definir o processo, as categorias de dados, a retenção e a preservação de pedidos e registros financeiros antes de planejar anonimização. |
| BE-09 | Endereço principal e remoção | Parcial. A [API de endereços](../../api/delivery.yaml) usa versão e já remove por inativação. | Permitir marcar um endereço ativo como principal. A remoção existente atende ao fluxo e pode continuar no mesmo contrato. |
| BE-10 | Nome na equipe | Atendido no escopo principal. `GET /api/v1/equipe` já retorna nome, verificação de e-mail e data de cadastro. | Nenhum para Equipe. O nome sugestivo no convite era opcional e fica sujeito a demanda própria. |
| BE-11 | Desconectar Mercado Pago | Pendente. A integração consulta e autoriza ou renova a conexão. | Definir desconexão e troca de vendedor com recuperação das operações pendentes. |
| BE-12 | Triagem de notificações | Parcial. A API entrega criação, tentativas, próxima tentativa, estado e filtros de tipo e estado. | Definir categorias sanitizadas de falha e reconhecimento. Avaliar reenvio após decidir deduplicação e limites. |
| BE-13 | Vendas por meio e exportação | Parcial. O [relatório](../../api/relatorios.yaml) agrega por canal e o extrato inclui forma de pagamento por movimento. | Acrescentar totais por meio e exportação auditada, com os mesmos filtros e regras financeiras do relatório. |
| BE-14 | Contadores no menu | Pendente. As filas consultam seus próprios dados por unidade. | Avaliar um resumo pequeno, limitado às ações do perfil e com atualização controlada. |
| BE-15 | Filtros adicionais de pedidos e mesas | Pendente. A fila de pedidos operacionais já filtra por estado e canal. | Adicionar filtro de estado em Meus pedidos, busca na fila operacional e filtro de situação em Mesas, conforme a demanda. Aplicar antes da paginação. |
| BE-16 | Reenvio e dados no cadastro | Pendente. Os limites de reenvio já existem no servidor e as respostas de solicitação são neutras. | BE-16A: informar tempos de reenvio no contrato. BE-16B: avaliar nome opcional no cadastro e tratar preferência de e-mail com BE-03/04. |
| BE-17 | Prévia pública do convite | Aguarda decisão. O destinatário aceita com código e a equipe autorizada consulta convites. | Validar a necessidade de exibir perfil e unidades antes do aceite e a exposição que esse acesso criaria. |
| BE-18 | Contato público do restaurante | Pendente. A API pública entrega o nome da casa. | Publicar somente contatos comerciais que o administrador escolher, junto da configuração de BE-02. |
| BE-19 | Rótulo público da mesa | Pendente. O QR identifica a mesa e o código autoriza a entrada. | Mostrar apenas rótulo e setor de mesa ativa, se a jornada justificar. |
| BE-20 | Status público e PWA | Pendente. `/api/v1/status` informa ambiente e etapa. A PWA tem versão de build própria. | Avaliar se a versão da aplicação e avisos operacionais precisam de projeção pública adicional. |
| BE-21 | Nome da unidade e da mesa no pedido | Pendente. `PedidoDetalhe` identifica unidade e comanda e já carrega os dados autorizados de entrega. | Acrescentar rótulos às projeções do titular e da mesa autorizada. Definir como preservar a apresentação de pedidos históricos. |
| BE-22 | Data e valor da tentativa de pagamento | Pendente. O resumo do checkout do cliente contém ID, estado, URL e última falha. | Expor data e valor da própria tentativa sem alterar as regras de confirmação do pagamento. |
| BE-23 | Observação por linha | Pendente. O pedido aceita observação geral, e composição e adicionais já fazem parte do snapshot. | Levar a nota opcional por linha da revisão do carrinho até o pedido e o KDS. |
| BE-24 | Atributos de preparo do produto | Pendente. O catálogo já tem grupos e opções de combos. | Definir no catálogo quando se exige ponto de preparo e quando se permite observação, com validação no servidor. |
| BE-25 | Pagamento antes do preparo na retirada | Aguarda decisão. Para retirada presencial, a [regra vigente](../../20_BUSINESS_RULES.md) autoriza o preparo após o aceite e exige saldo quitado para confirmar a retirada. A retirada online aguarda pagamento antes do aceite. | Confirmar se o balcão deve cobrar integralmente antes do preparo. Se aprovado, atualizar a regra de negócio e o comando no backend. |

## Plano proposto

A sequência prioriza a autonomia em Minha conta e a identidade pública da
casa. Cada entrega inclui a API e o consumo pela interface quando aplicável.
Preferências, coleta de novos dados e mudanças operacionais dependem de
decisão de produto.

### 1. Conta, sessões e endereços

- **Conta e reenvio (BE-05 e BE-16A).** Reutilizar a confirmação por código e
  os limites atuais. Associar o reenvio autenticado à conta da sessão.
  Publicar tempos de espera e validade usando respostas que preservem o sigilo
  da existência da conta. Validar na API e na UI expiração, reenvio, código
  consumido, atualização do estado da conta e isolamento entre empresas.
- **Senha e sessões (BE-06 e BE-07).** Reutilizar a política de senha e a
  revogação já conferida pelo servidor. Definir se a troca renova a sessão
  atual ou exige novo login. Validar senha atual incorreta, tokens de sessões
  revogadas, operações concorrentes de refresh, auditoria e isolamento por
  empresa. A operação de encerrar outras sessões preserva a sessão corrente.
- **Endereço principal (BE-09).** Garantir no banco no máximo um principal
  ativo por cliente e empresa. Validar ativação concorrente, versão
  desatualizada, inativação do principal e seleção no checkout de entrega.
- **Decisões da conta (BE-03, BE-04, BE-08 e BE-16B).** Confirmar finalidade e
  necessidade de CPF antes de coletar o dado. Definir separadamente preferência
  de e-mail e comunicações necessárias à operação. Avaliar se o cadastro
  precisa de nome opcional ou se Minha conta atende à jornada. Para
  autoexclusão, decidir alcance, retenção e tratamento de pedidos em curso
  com os responsáveis pelo produto e pelos dados. Se o recurso for aprovado,
  validar reautenticação, revogação de sessões, retomada de falhas e
  preservação do histórico financeiro nos termos definidos.

### 2. Marca e contato público

- **Configuração administrativa (BE-02).** Definir a configuração
  versionada por empresa e reaproveitar o serviço de mídia onde couber.
  Validar tipo e tamanho da imagem, remoção de metadados, publicação,
  substituição e remoção. Verificar a negativa por perfil, o conflito de
  versão e o isolamento do arquivo entre empresas.
- **Projeção pública (BE-01 e BE-18).** Publicar logo, banner, slogan e
  contatos comerciais como campos opcionais por host. BE-01 e BE-18 dependem
  da configuração de BE-02 para edição. Validar duas empresas com marcas
  distintas, uma empresa sem personalização e o comportamento da interface
  quando a mídia falha.

### 3. Configuração dos itens e acompanhamento

- **Preparo por item (BE-23 e BE-24).** Definir os atributos no catálogo antes
  de habilitar campos específicos de preparo na interface. Usar escolha
  estruturada quando o ponto for obrigatório. Validar a nota na revisão do
  carrinho, preservar o conteúdo no snapshot e projetar no pedido e no KDS.
  Cobrir produto simples, combo, linha com múltiplas unidades e produtos sem
  preparo. Conferir retrocompatibilidade, revisão vencida e cálculo de preço.
- **Rótulos e tentativas (BE-21 e BE-22).** Entregar projeções compatíveis com
  clientes existentes. Validar pedido de retirada, delivery e mesa, troca de
  nome da unidade, duas tentativas do mesmo pedido com valores corretos e
  negativa a quem não tem acesso ao pedido. Os dois itens podem evoluir
  independentemente da configuração do catálogo.

### 4. Pagamentos e operação financeira

- **Desconexão (BE-11).** Antes de implementar a ação, definir quais operações
  bloqueiam a troca de vendedor e quais precisam conservar acesso à conexão
  anterior para reconciliar ou devolver valores. Validar administrador
  reautenticado, isolamento, concorrência com novas cobranças, repetição do
  comando e recuperação após falha com o provedor. Usar o simulador na
  regressão e o ambiente externo autorizado para homologação.
- **Triagem (BE-12).** Primeiro expor categorias de falha e reconhecimento
  auditável. Reenvio fica condicionado à definição de elegibilidade e
  deduplicação. Verificar duas unidades, permissão, repetição do comando e
  ausência de conteúdo de e-mail ou contato na projeção.
- **Relatório (BE-13).** Usar os critérios de data, fuso, unidade e saldo
  vigentes. Validar que o agrupamento e o CSV conciliam com recebimentos,
  devoluções, ajustes e comandas com várias rodadas. Auditar a exportação e
  verificar negativas por perfil e unidade.

### 5. Consultas e melhorias condicionadas à demanda

- **Filtros e contadores (BE-15 e BE-14).** Começar pelos filtros utilizados
  na operação. Validar paginação após o filtro, ordenação estável e duas
  unidades. Medir as consultas e avaliar contadores em entrega própria,
  atualizados pelos eventos já disponíveis e restritos à autorização efetiva.
- **QR de mesa e status (BE-19 e BE-20).** Validar primeiro quais rótulos e
  avisos precisam ser públicos. Para a mesa, testar inatividade e tentativa
  de leitura em outro tenant. Para o status, manter a projeção opcional e
  preservar o contrato de `/actuator/health`.
- **Prévia de convite (BE-17).** Só avançar se o benefício justificar uma
  consulta pública adicional. Se aprovada, provar que códigos expirados,
  consumidos, revogados ou de outra empresa não revelam perfil nem unidades.

### Decisão independente sobre retirada (BE-25)

Antes de agendar a implementação, confirmar a operação do balcão com o
proprietário e atualizar as [regras de negócio](../../20_BUSINESS_RULES.md).
Se a cobrança antes do preparo for aprovada, validar a autorização e a
quitação no servidor com PostgreSQL. Cobrir retirada presencial sem
pagamento, pagamento parcial, quitação integral, corrida entre caixa e
cozinha e reexecução do mesmo comando. Conferir também o fluxo de retirada
online e os demais canais.

## Critério para marcar um item como atendido

Atualizar as fontes de [segurança](../../04_SECURITY.md),
[tenancy](../../06_MULTI_TENANT.md), [APIs](../../08_API_STANDARDS.md) e
[acessos](../../11_ACCESS_CONTROL.md) conforme o assunto. Registrar o contrato
OpenAPI, os testes positivos e negativos em PostgreSQL, a jornada da
interface quando aplicável e o SHA validado no
[checkpoint](../../25_EXECUTION_STATUS.md). Seguir os
[critérios comuns de entrega](../../12_DEFINITION_OF_DONE.md) e a
[estratégia de testes](../../26_TEST_STRATEGY.md). A revisão documental de
24/11 não executou essas evoluções.
