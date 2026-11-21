# Graph Report - PROJETO DOCKER  (2026-09-09)

## Corpus Check
- 211 files · ~229,383 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1358 nodes · 1736 edges · 153 communities (130 shown, 23 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 169 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `759bd011`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- pos.js
- ocr_boleto.py
- faturamentoController.js
- orcamentoOCRController.js
- ESTRUTURA COMPLETA DO PROJETO — "PROJETO DOCKER"
- app.js
- pedidoComprasController.js
- requisicoesController.js
- detalhe.js
- scriptPedidos.js
- pdvController.js
- 6. Catálogo completo de rotas e endpoints
- nova.js
- scriptTransferencias.js
- ocr_processor.py
- baixaBoletosController.js
- contagemController.js
- authController.js
- scriptControlBuy.js
- CompilerPySIEG.py
- acompanhamentoNotasController.js
- authMiddleware.js
- ensureAuth
- acompanhamentoFinanceiroRoutes.js
- produtoRoutes.js
- analiseTransferenciasController.js
- script.js
- RESUMO DO PROJETO — "PROJETO DOCKER"
- baixaBoletosRoutes.js
- exportacaoRoutes.js
- transferenciasController.js
- lista.js
- acompanhamentoFinanceiroController.js
- oracle.js
- calculadoraCustoRoutes.js
- consultaProdutosController.js
- homeRoutes.js
- scriptAnaliseTransferencias.js
- controleCartaoController.js
- consultaController.js
- acompanhamentoNotasLiteRoutes.js
- consultaProdutosRoutes.js
- controleCartaoRoutes.js
- faturamentoRoutes.js
- analiseTransferenciasRoutes.js
- transferenciasRoutes.js
- create_user.js
- scriptPendencia.js
- run_ddl.js
- test_fin.js
- dreController.js
- blingClient.js
- markupController.js
- itau_sispag.py
- Estrutura do Banco de Dados — ERP Sankhya (Oracle)
- comprasMarcasController.js
- 7. Controllers — funções exportadas
- package.json
- analise-transferencias-modern.js
- compras-marcas.js
- dre-resumo.test.js
- faturamento-marcas.js
- entradaSaidaController.js
- receitaDespesaController.js
- report-loading.js
- Estrutura Sankhya usada pela baixa de boletos
- 11. Tabelas / views do banco (Sankhya/Oracle)
- Q: as entrada que são as notas devem puxar tudo que estiver importado para o portal de importação xml memso que não esteja lançada ainda , pq eu preciso saber a entrada real que teve e não o que tava somente lançado
- Q: crie um painel de administração de categorias do painel principal
- Q: e se eu quiser sumir com uma pagina mas não quero deletala quero somente fazer ela não aparecer mais
- Q: só posso alterar 1 por vez, não posso alterar mais de 1 usuário ou painel
- Q: relatorio Entrada x Saída ORA-01722 invalid number
- Q: Integrar notas fiscais emitidas do Bling ao relatório Entrada x Saída conforme o período do filtro
- Q: Corrigir autenticação e vinculação do Bling da SG no Entrada x Saída
- Q: Painel Entrada x Saída não consulta nem mostra os valores do Bling no período
- Q: Adaptar o relatório de Markup do PBIX para a aplicação com visual moderno nas cores da logo
- Q: Mostrar o valor de venda em cima de cada barra do gráfico de Markup
- Q: Usar no Markup a fórmula DAX informada de percentual de desconto
- Q: Corrigir Markup para RB Markup dividido pelo custo total
- Q: O relatório de Markup está considerando devoluções?
- Q: Para produtos sem preço de custo considerar metade do valor da última venda
- Q: Relatório Entrada x Saída não carrega e parece estar em loop
- Q: Melhorar filtros visuais do Markup e fazer números completos caberem nos cards
- Q: Deixar mais escura a fonte dentro dos filtros do Markup
- Q: Ajustar círculo decorativo do título que ultrapassou a borda
- Q: Restaurar círculo parcial grande no título do Markup
- Q: Restringir valores do Bling no Entrada x Saída às empresas 4 e 5
- Q: Excluir bonificação, vale funcionário e devolução do relatório de Markup
- Q: Corrigir valores do Faturamento por Vendedor com as exclusões comerciais do Markup
- Q: Separar TOPs de venda e devolução no Faturamento por Vendedor
- Q: Nas TOPs de venda, reconhecer somente a parte da nota além do crédito de cliente
- Q: Alinhar venda bruta e líquida do Markup ao faturamento e adicionar loading
- Q: Criar caminho e tela inicial do relatório DRE
- Q: Estruturar a DRE com valores e percentuais sobre Receita Bruta
- Q: Adicionar despesas operacionais e subtítulos à tela DRE
- Q: Permitir DRE por empresa ou grupo consolidado
- Q: Inserir Lucro Bruto antes do Resultado Operacional na DRE
- Q: Adicionar Despesas Financeiras e Lucro Líquido à DRE
- Q: Configurar Grupo Centro e Grupo Sul na DRE
- Q: Conectar Receita Bruta e Receita Líquida da DRE à regra validada anteriormente
- Q: Calcular Impostos sobre vendas da DRE pela TGFFIN
- Q: Calcular Comissões sobre vendas da DRE pela TGFFIN
- Q: Calcular Deduções da Receita e abrir detalhamento por parceiro nas linhas analíticas da DRE
- Q: Configurar Custos Variáveis da DRE por naturezas da TGFFIN
- Q: Configurar Gastos com Pessoal da DRE por naturezas da TGFFIN
- Q: Configurar Utilidades e Serviços da DRE por naturezas da TGFFIN
- Q: do relatorio de entrada x saida remova o modulo do bling esta pesando muito , deixa sem consultar por hora
- Q: faça todas as telas serem responsivas ainda temos monitores com resolução menor que hd aqui na empresa
- Q: ajusta os numeros dos card , pq os numeros tão muito grandes ficando fora de grade
- Q: Criar dois relatorios: faturamento por vendedor e marca; e marca agrupada por linha, com valor, itens, produtos unicos e vendas.
- Q: Criar relatorio de compra por marca semelhante ao faturamento por marca
- Q: Automatizar deploy do localhost por SFTP para /var/www/PROJETO com PM2 sem Docker
- Q: Analisar PBIX 11 - TRANSFERENCIA ENTRE LOJAS e criar relatorio web moderno e simplificado
- acompanhamentoNotasRoutes.js
- dreRoutes.js
- entradaSaidaRoutes.js
- markupRoutes.js
- receitaDespesaRoutes.js
- requisicoesRoutes.js
- Deploy por SFTP
- TSICTA — Referência de Colunas (Contas Bancárias Sankhya)
- 4. Bootstrap — `app.js`
- coletorRoutes.js
- bcrypt
- bootstrap-icons
- cookie-parser
- cors
- dotenv
- ejs
- exceljs
- fs
- jsonwebtoken
- multer
- path
- projeto
- sqlite3
- upload
- gerenciamentoCategoriasController.js
- express
- fluxoCaixaRoutes.js
- fluxo-caixa-resumo.js
- acompanhamentoFinanceiroRoutes.js
- fluxo-caixa-detalhes.js
- gerenciamentoUsuariosController.js
- body-parser

## God Nodes (most connected - your core abstractions)
1. `ensureAuth()` - 23 edges
2. `6. Catálogo completo de rotas e endpoints` - 22 edges
3. `montar_dados()` - 18 edges
4. `ESTRUTURA COMPLETA DO PROJETO — "PROJETO DOCKER"` - 13 edges
5. `7. Controllers — funções exportadas` - 11 edges
6. `Estrutura do Banco de Dados — ERP Sankhya (Oracle)` - 11 edges
7. `r2()` - 9 edges
8. `podeSeparar()` - 9 edges
9. `RESUMO DO PROJETO — "PROJETO DOCKER"` - 9 edges
10. `filtroTipoNegociacao()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `screens()` --calls--> `loadRules()`  [EXTRACTED]
  controllers/gerenciamentoUsuariosController.js → config/screenPermissions.js
- `index()` --calls--> `loadMenu()`  [EXTRACTED]
  controllers/gerenciamentoCategoriasController.js → config/menuCatalog.js
- `assignApp()` --references--> `APPS`  [EXTRACTED]
  controllers/gerenciamentoCategoriasController.js → config/menuCatalog.js
- `updateScreenRoles()` --references--> `SCREENS`  [EXTRACTED]
  controllers/gerenciamentoUsuariosController.js → config/screenPermissions.js
- `postPdvLogin()` --calls--> `authenticatePdv()`  [EXTRACTED]
  controllers/pdvController.js → middleware/authMiddleware.js

## Import Cycles
- None detected.

## Communities (153 total, 23 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.18
Nodes (11): bcrypt, exceljs, moment, multer, dependencies, bcrypt, exceljs, moment (+3 more)

### Community 1 - "pos.js"
Cohesion: 0.07
Nodes (45): allBrands, allPaymentMethods, cart, checkAndCreateHeader(), clientNameInput, closeBrandModal(), closeMobileCart(), closeModal() (+37 more)

### Community 2 - "ocr_boleto.py"
Cohesion: 0.06
Nodes (51): _carregar_parsers(), _configurar_tesseract(), decode_barcode(), detectar_modelo_pdf(), detectar_tipo(), linha_para_barcode(), main(), montar_dados() (+43 more)

### Community 3 - "faturamentoController.js"
Cohesion: 0.11
Nodes (37): anoAnterior(), apiDados(), apiFiltros(), apiHeatmap(), apiMarcas(), apiMetas(), apiMetaSet(), apiPainel() (+29 more)

### Community 4 - "orcamentoOCRController.js"
Cohesion: 0.07
Nodes (24): db, excelColToNum(), ExcelJS, executarPython(), fs, path, preencherExcel(), processarImagem() (+16 more)

### Community 5 - "ESTRUTURA COMPLETA DO PROJETO — "PROJETO DOCKER""
Cohesion: 0.17
Nodes (11): 10. Docker, 12. Pontos de atenção / bugs conhecidos, 1. Visão geral, 2. Stack tecnológica, 3. Árvore de diretórios comentada, 5. Autenticação — `middleware/authMiddleware.js`, 8. Views, 9. Python — OCR de Orçamento (+3 more)

### Community 6 - "app.js"
Cohesion: 0.05
Nodes (39): acompanhamentoFinanceiroRoutes, acompanhamentoNotasLiteRoutes, acompanhamentoNotasRoutes, analiseTransferenciasRoutes, app, authMiddleware, authRoutes, baixaBoletosRoutes (+31 more)

### Community 8 - "requisicoesController.js"
Cohesion: 0.13
Nodes (18): assumirSeparacao(), criarRequisicao(), db, detalhe(), empresaDoUsuario(), EMPRESAS_DESTINO, GRUPOS, index() (+10 more)

### Community 9 - "detalhe.js"
Cohesion: 0.16
Nodes (23): alterarParcial(), assumir(), cancelar(), carregar(), CLASSES, desenharBarra(), desenharCabecalho(), desenharItens() (+15 more)

### Community 10 - "scriptPedidos.js"
Cohesion: 0.13
Nodes (15): apagarPedido(), carregaPedidosFeitos(), carregarPedidos(), exportarPDF(), filtrarFormaPagamento(), filtrarFornecedor(), filtrarPedidosPorFornecedor(), fornDisponiveis (+7 more)

### Community 11 - "pdvController.js"
Cohesion: 0.10
Nodes (12): authMiddleware, db, getManagerDashboard(), getMyOrders(), getSalesDashboard(), moment, oracledb, authMiddleware (+4 more)

### Community 12 - "6. Catálogo completo de rotas e endpoints"
Cohesion: 0.09
Nodes (22): 6.10 Pedidos de Compra (`/` — paths de topo) — `pedidoComprasRoutes`, 6.11 Transferências (`/transferencias`) — `transferenciasRoutes`, 6.12 Análise de Transferências (`/analise-transferencias`) — `analiseTransferenciasRoutes`, 6.13 Requisições entre Lojas (`/requisicoes`) — `requisicoesRoutes`, 6.14 Orçamento OCR (`/orcamento-ocr`) — `orcamentoOCR.js`, 6.15.1 Compras por Marca (`/compras-marcas`), 6.15 Faturamento (`/faturamento`) — `faturamentoRoutes`, 6.16 Acompanhamento de Notas (`/acompanhamento-notas`) — 👑 ADMIN (+14 more)

### Community 13 - "nova.js"
Cohesion: 0.14
Nodes (18): adicionar(), alterarQtd(), atualizarRodape(), btnEnviar, buscar(), caixaResultados, campoBusca, campoDestino (+10 more)

### Community 14 - "scriptTransferencias.js"
Cohesion: 0.20
Nodes (12): adicionarItem(), buscarProduto(), carregarEstoque(), limparProduto(), listaTransferencias, locaisDestino, locaisOrigem, removerItem() (+4 more)

### Community 15 - "ocr_processor.py"
Cohesion: 0.19
Nodes (14): clean_description(), detect_horizontal_lines(), extract_items(), normalize_text(), parse_line(), parse_number(), process_image(), Detecta linhas horizontais na imagem usando OpenCV e retorna seus valores Y orde (+6 more)

### Community 16 - "baixaBoletosController.js"
Cohesion: 0.08
Nodes (27): apiBaixar(), apiBuscarPorCodparc(), apiUpload(), buscarCnpjsMapeados(), buscarContaBancaria(), casarBoleto(), codigoBarrasDaLinhaDigitavel(), criarMovimentoBancario() (+19 more)

### Community 17 - "contagemController.js"
Cohesion: 0.15
Nodes (6): db, oracledb, authMiddleware, contagemController, express, router

### Community 18 - "authController.js"
Cohesion: 0.20
Nodes (8): authenticate(), db, generateToken(), jwt, postLogin(), authController, express, router

### Community 19 - "scriptControlBuy.js"
Cohesion: 0.27
Nodes (10): acoesNota, carregarNotasFiscais(), carregarNotasFiscais2(), carregarNotasFiscais3(), carregarNotasFiscais4(), carregarNotasFiscais5(), createToastContainer(), lojas (+2 more)

### Community 20 - "CompilerPySIEG.py"
Cohesion: 0.24
Nodes (11): extrair_dados_xml(), formatar_data(), gerar_planilha_importacao(), main(), processar_todas_empresas(), Processa todas as pastas e retorna DataFrame formatado para importação, Valida se os dados obrigatórios estão presentes, Gera a planilha no formato correto para importação (+3 more)

### Community 21 - "acompanhamentoNotasController.js"
Cohesion: 0.18
Nodes (4): db, path, TOP_ENTRADA, TOPS_SQL

### Community 22 - "authMiddleware.js"
Cohesion: 0.12
Nodes (13): requireRole(), controller, { ensureAuth, requireRole }, express, router, controller, { ensureAuth, requireRole }, express (+5 more)

### Community 23 - "ensureAuth"
Cohesion: 0.40
Nodes (4): { ensureAuth }, express, pedidoComprasController, router

### Community 24 - "acompanhamentoFinanceiroRoutes.js"
Cohesion: 0.20
Nodes (8): ensureAuth(), ctrl, { ensureAuth }, express, router, controller, { ensureAuth }, router

### Community 25 - "produtoRoutes.js"
Cohesion: 0.20
Nodes (6): db, oracledb, authMiddleware, express, produtoController, router

### Community 26 - "analiseTransferenciasController.js"
Cohesion: 0.17
Nodes (9): clausulaIn(), dashboard(), dataValida(), db, grupoEmpresaSql(), listaNumerica(), oracledb, r2() (+1 more)

### Community 27 - "script.js"
Cohesion: 0.27
Nodes (6): carregarContagens(), dropdownItems, dropdownToggle, exportarContagens(), salvarContagem(), zerarContagens()

### Community 28 - "RESUMO DO PROJETO — "PROJETO DOCKER""
Cohesion: 0.20
Nodes (9): 1. Stack Tecnológica, 2. Arquitetura, 3. Módulos da Aplicação, 4. Banco de Dados (Sankhya), 5. Docker, 6. Estado Atual (branch `PDV-EXC`), 7. Pontos de Atenção / Dívidas Técnicas, 8. Decisões Confirmadas (+1 more)

### Community 29 - "baixaBoletosRoutes.js"
Cohesion: 0.27
Nodes (10): db, DEFAULT_CATEGORIES, defaults(), loadMenu(), { loadRules, screenForPath }, db, enforceScreenAccess(), loadRules() (+2 more)

### Community 30 - "exportacaoRoutes.js"
Cohesion: 0.22
Nodes (6): db, ExcelJS, authMiddleware, exportacaoController, express, router

### Community 32 - "lista.js"
Cohesion: 0.33
Nodes (8): atualizarContadores(), cacheRequisicoes, carregarLista(), CLASSES, desenharLista(), iniciarLista(), listaConfig, ROTULOS

### Community 33 - "acompanhamentoFinanceiroController.js"
Cohesion: 0.29
Nodes (6): apiDados(), db, path, TOP_ENTRADA, TOPS_SQL, validData()

### Community 34 - "oracle.js"
Cohesion: 0.38
Nodes (5): close(), getConnection(), oracledb, simpleExecute(), util

### Community 35 - "calculadoraCustoRoutes.js"
Cohesion: 0.29
Nodes (4): calculadoraCustoController, { ensureAuth }, express, router

### Community 37 - "homeRoutes.js"
Cohesion: 0.29
Nodes (4): authMiddleware, express, homeController, router

### Community 38 - "scriptAnaliseTransferencias.js"
Cohesion: 0.48
Nodes (5): carregarAnalisePorLocal(), carregarAnalisePorProduto(), carregarTransferenciasFinalizadas(), carregarTransferenciasPendentes(), setupTabListeners()

### Community 41 - "acompanhamentoNotasLiteRoutes.js"
Cohesion: 0.26
Nodes (11): carregar(), falha(), receitaService, salvar(), CAMPOS, carregar(), db, erro() (+3 more)

### Community 42 - "consultaProdutosRoutes.js"
Cohesion: 0.40
Nodes (4): consultaProdutosController, { ensureAuth }, express, router

### Community 43 - "controleCartaoRoutes.js"
Cohesion: 0.40
Nodes (4): controleCartaoController, { ensureAuth }, express, router

### Community 44 - "faturamentoRoutes.js"
Cohesion: 0.40
Nodes (4): { ensureAuth }, express, faturamentoController, router

### Community 46 - "transferenciasRoutes.js"
Cohesion: 0.40
Nodes (4): { ensureAuth }, express, router, transferenciasController

### Community 56 - "dreController.js"
Cohesion: 0.09
Nodes (29): bindsEmpresas(), CATEGORIAS, competenciaValida(), CREDITO_CLIENTE, db, detalhes(), EMPRESAS, empresasDaQuery() (+21 more)

### Community 57 - "blingClient.js"
Cohesion: 0.17
Nodes (21): accessToken(), crypto, decrypt(), detailCache, encrypt(), encryptionKey(), fs, listHeaders() (+13 more)

### Community 58 - "markupController.js"
Cohesion: 0.17
Nodes (13): CREDITO_CLIENTE, db, filtroTipoNegociacao(), inClause(), metrics(), movimentoMarkup(), numberList(), path (+5 more)

### Community 59 - "itau_sispag.py"
Cohesion: 0.22
Nodes (12): _data(), detect(), _linha_para_barcode(), _numero(), _parse_bloco(), parse_pdf(), Extrai todos os campos de um bloco de texto de um comprovante., Retorna True se o texto corresponde ao modelo Itaú Sispag. (+4 more)

### Community 60 - "Estrutura do Banco de Dados — ERP Sankhya (Oracle)"
Cohesion: 0.17
Nodes (11): 10. O que já existe no projeto (para reaproveitar), 1. O que é, 2. Conexão, 3. Como consultar, 4. Tabelas principais, 5. Relacionamentos-chave, 6. Campos importantes de TGFCAB e TGFFIN, 7. Armadilhas (aprendidas na prática — leia antes de escrever queries) (+3 more)

### Community 61 - "comprasMarcasController.js"
Cohesion: 0.38
Nodes (11): APPS, assignApp(), cleanIcon(), cleanKey(), create(), db, { loadMenu, APPS }, redirect() (+3 more)

### Community 62 - "7. Controllers — funções exportadas"
Cohesion: 0.18
Nodes (11): 7. Controllers — funções exportadas, `acompanhamentoFinanceiroController.js` (2 exports), `acompanhamentoNotasController.js` (6 exports), Controllers pequenos, `faturamentoController.js` (11 exports), `orcamentoOCRController.js` (7 exports), `pdvController.js` (13 exports), `pedidos/pedidoComprasController.js` (24 exports) (+3 more)

### Community 63 - "package.json"
Cohesion: 0.18
Nodes (10): author, description, keywords, license, main, name, scripts, deploy (+2 more)

### Community 64 - "analise-transferencias-modern.js"
Cohesion: 0.36
Nodes (8): count(), fill(), load(), partnerRows(), render(), renderGroups(), renderItems(), renderTransferDetails()

### Community 65 - "compras-marcas.js"
Cohesion: 0.36
Nodes (8): appendMany(), cascade(), count(), fill(), filtros(), load(), render(), wireMulti()

### Community 66 - "dre-resumo.test.js"
Cohesion: 0.24
Nodes (7): calcularDre(), carregarDre(), assert, { calcularDre }, fs, { test }, vm

### Community 67 - "faturamento-marcas.js"
Cohesion: 0.36
Nodes (8): appendMany(), cascade(), count(), fill(), filtros(), load(), render(), wireMulti()

### Community 68 - "entradaSaidaController.js"
Cohesion: 0.31
Nodes (6): apiResumo(), dataValida(), db, EMPRESAS_RELATORIO, path, TOPS_SAIDA_FISCAL

### Community 69 - "receitaDespesaController.js"
Cohesion: 0.32
Nodes (5): apiResumo(), dataValida(), db, opcao(), path

### Community 70 - "report-loading.js"
Cohesion: 0.53
Nodes (4): begin(), build(), finish(), reveal()

### Community 71 - "Estrutura Sankhya usada pela baixa de boletos"
Cohesion: 0.40
Nodes (4): Estrutura Sankhya usada pela baixa de boletos, Fontes de dados, Regra de identificação, Segurança da baixa

### Community 72 - "11. Tabelas / views do banco (Sankhya/Oracle)"
Cohesion: 0.40
Nodes (5): 11. Tabelas / views do banco (Sankhya/Oracle), Padrão Sankhya, Procedures PL/SQL (integração), Tabelas customizadas (JIVA. / AD_. / YSC.), Views customizadas

### Community 73 - "Q: as entrada que são as notas devem puxar tudo que estiver importado para o portal de importação xml memso que não esteja lançada ainda , pq eu preciso saber a entrada real que teve e não o que tava somente lançado"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: as entrada que são as notas devem puxar tudo que estiver importado para o portal de importação xml memso que não esteja lançada ainda , pq eu preciso saber a entrada real que teve e não o que tava somente lançado, Source Nodes

### Community 74 - "Q: crie um painel de administração de categorias do painel principal"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: crie um painel de administração de categorias do painel principal, Source Nodes

### Community 75 - "Q: e se eu quiser sumir com uma pagina mas não quero deletala quero somente fazer ela não aparecer mais"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: e se eu quiser sumir com uma pagina mas não quero deletala quero somente fazer ela não aparecer mais, Source Nodes

### Community 76 - "Q: só posso alterar 1 por vez, não posso alterar mais de 1 usuário ou painel"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: só posso alterar 1 por vez, não posso alterar mais de 1 usuário ou painel, Source Nodes

### Community 77 - "Q: relatorio Entrada x Saída ORA-01722 invalid number"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: relatorio Entrada x Saída ORA-01722 invalid number, Source Nodes

### Community 78 - "Q: Integrar notas fiscais emitidas do Bling ao relatório Entrada x Saída conforme o período do filtro"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Integrar notas fiscais emitidas do Bling ao relatório Entrada x Saída conforme o período do filtro, Source Nodes

### Community 79 - "Q: Corrigir autenticação e vinculação do Bling da SG no Entrada x Saída"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Corrigir autenticação e vinculação do Bling da SG no Entrada x Saída, Source Nodes

### Community 80 - "Q: Painel Entrada x Saída não consulta nem mostra os valores do Bling no período"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Painel Entrada x Saída não consulta nem mostra os valores do Bling no período, Source Nodes

### Community 81 - "Q: Adaptar o relatório de Markup do PBIX para a aplicação com visual moderno nas cores da logo"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Adaptar o relatório de Markup do PBIX para a aplicação com visual moderno nas cores da logo, Source Nodes

### Community 82 - "Q: Mostrar o valor de venda em cima de cada barra do gráfico de Markup"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Mostrar o valor de venda em cima de cada barra do gráfico de Markup, Source Nodes

### Community 83 - "Q: Usar no Markup a fórmula DAX informada de percentual de desconto"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Usar no Markup a fórmula DAX informada de percentual de desconto, Source Nodes

### Community 84 - "Q: Corrigir Markup para RB Markup dividido pelo custo total"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Corrigir Markup para RB Markup dividido pelo custo total, Source Nodes

### Community 85 - "Q: O relatório de Markup está considerando devoluções?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: O relatório de Markup está considerando devoluções?, Source Nodes

### Community 86 - "Q: Para produtos sem preço de custo considerar metade do valor da última venda"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Para produtos sem preço de custo considerar metade do valor da última venda, Source Nodes

### Community 87 - "Q: Relatório Entrada x Saída não carrega e parece estar em loop"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Relatório Entrada x Saída não carrega e parece estar em loop, Source Nodes

### Community 88 - "Q: Melhorar filtros visuais do Markup e fazer números completos caberem nos cards"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Melhorar filtros visuais do Markup e fazer números completos caberem nos cards, Source Nodes

### Community 89 - "Q: Deixar mais escura a fonte dentro dos filtros do Markup"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Deixar mais escura a fonte dentro dos filtros do Markup, Source Nodes

### Community 90 - "Q: Ajustar círculo decorativo do título que ultrapassou a borda"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Ajustar círculo decorativo do título que ultrapassou a borda, Source Nodes

### Community 91 - "Q: Restaurar círculo parcial grande no título do Markup"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Restaurar círculo parcial grande no título do Markup, Source Nodes

### Community 92 - "Q: Restringir valores do Bling no Entrada x Saída às empresas 4 e 5"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Restringir valores do Bling no Entrada x Saída às empresas 4 e 5, Source Nodes

### Community 93 - "Q: Excluir bonificação, vale funcionário e devolução do relatório de Markup"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Excluir bonificação, vale funcionário e devolução do relatório de Markup, Source Nodes

### Community 94 - "Q: Corrigir valores do Faturamento por Vendedor com as exclusões comerciais do Markup"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Corrigir valores do Faturamento por Vendedor com as exclusões comerciais do Markup, Source Nodes

### Community 95 - "Q: Separar TOPs de venda e devolução no Faturamento por Vendedor"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Separar TOPs de venda e devolução no Faturamento por Vendedor, Source Nodes

### Community 96 - "Q: Nas TOPs de venda, reconhecer somente a parte da nota além do crédito de cliente"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Nas TOPs de venda, reconhecer somente a parte da nota além do crédito de cliente, Source Nodes

### Community 97 - "Q: Alinhar venda bruta e líquida do Markup ao faturamento e adicionar loading"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Alinhar venda bruta e líquida do Markup ao faturamento e adicionar loading, Source Nodes

### Community 98 - "Q: Criar caminho e tela inicial do relatório DRE"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Criar caminho e tela inicial do relatório DRE, Source Nodes

### Community 99 - "Q: Estruturar a DRE com valores e percentuais sobre Receita Bruta"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Estruturar a DRE com valores e percentuais sobre Receita Bruta, Source Nodes

### Community 100 - "Q: Adicionar despesas operacionais e subtítulos à tela DRE"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Adicionar despesas operacionais e subtítulos à tela DRE, Source Nodes

### Community 101 - "Q: Permitir DRE por empresa ou grupo consolidado"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Permitir DRE por empresa ou grupo consolidado, Source Nodes

### Community 102 - "Q: Inserir Lucro Bruto antes do Resultado Operacional na DRE"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Inserir Lucro Bruto antes do Resultado Operacional na DRE, Source Nodes

### Community 103 - "Q: Adicionar Despesas Financeiras e Lucro Líquido à DRE"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Adicionar Despesas Financeiras e Lucro Líquido à DRE, Source Nodes

### Community 104 - "Q: Configurar Grupo Centro e Grupo Sul na DRE"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Configurar Grupo Centro e Grupo Sul na DRE, Source Nodes

### Community 105 - "Q: Conectar Receita Bruta e Receita Líquida da DRE à regra validada anteriormente"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Conectar Receita Bruta e Receita Líquida da DRE à regra validada anteriormente, Source Nodes

### Community 106 - "Q: Calcular Impostos sobre vendas da DRE pela TGFFIN"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Calcular Impostos sobre vendas da DRE pela TGFFIN, Source Nodes

### Community 107 - "Q: Calcular Comissões sobre vendas da DRE pela TGFFIN"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Calcular Comissões sobre vendas da DRE pela TGFFIN, Source Nodes

### Community 108 - "Q: Calcular Deduções da Receita e abrir detalhamento por parceiro nas linhas analíticas da DRE"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Calcular Deduções da Receita e abrir detalhamento por parceiro nas linhas analíticas da DRE, Source Nodes

### Community 109 - "Q: Configurar Custos Variáveis da DRE por naturezas da TGFFIN"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Configurar Custos Variáveis da DRE por naturezas da TGFFIN, Source Nodes

### Community 110 - "Q: Configurar Gastos com Pessoal da DRE por naturezas da TGFFIN"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Configurar Gastos com Pessoal da DRE por naturezas da TGFFIN, Source Nodes

### Community 111 - "Q: Configurar Utilidades e Serviços da DRE por naturezas da TGFFIN"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Configurar Utilidades e Serviços da DRE por naturezas da TGFFIN, Source Nodes

### Community 112 - "Q: do relatorio de entrada x saida remova o modulo do bling esta pesando muito , deixa sem consultar por hora"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: do relatorio de entrada x saida remova o modulo do bling esta pesando muito , deixa sem consultar por hora, Source Nodes

### Community 113 - "Q: faça todas as telas serem responsivas ainda temos monitores com resolução menor que hd aqui na empresa"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: faça todas as telas serem responsivas ainda temos monitores com resolução menor que hd aqui na empresa, Source Nodes

### Community 114 - "Q: ajusta os numeros dos card , pq os numeros tão muito grandes ficando fora de grade"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: ajusta os numeros dos card , pq os numeros tão muito grandes ficando fora de grade, Source Nodes

### Community 115 - "Q: Criar dois relatorios: faturamento por vendedor e marca; e marca agrupada por linha, com valor, itens, produtos unicos e vendas."
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Criar dois relatorios: faturamento por vendedor e marca; e marca agrupada por linha, com valor, itens, produtos unicos e vendas., Source Nodes

### Community 116 - "Q: Criar relatorio de compra por marca semelhante ao faturamento por marca"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Criar relatorio de compra por marca semelhante ao faturamento por marca, Source Nodes

### Community 117 - "Q: Automatizar deploy do localhost por SFTP para /var/www/PROJETO com PM2 sem Docker"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Automatizar deploy do localhost por SFTP para /var/www/PROJETO com PM2 sem Docker, Source Nodes

### Community 118 - "Q: Analisar PBIX 11 - TRANSFERENCIA ENTRE LOJAS e criar relatorio web moderno e simplificado"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Analisar PBIX 11 - TRANSFERENCIA ENTRE LOJAS e criar relatorio web moderno e simplificado, Source Nodes

### Community 119 - "acompanhamentoNotasRoutes.js"
Cohesion: 0.40
Nodes (4): ctrl, { ensureAuth }, express, router

### Community 120 - "dreRoutes.js"
Cohesion: 0.40
Nodes (4): controller, { ensureAuth }, express, router

### Community 121 - "entradaSaidaRoutes.js"
Cohesion: 0.40
Nodes (4): controller, { ensureAuth }, express, router

### Community 122 - "markupRoutes.js"
Cohesion: 0.40
Nodes (4): controller, { ensureAuth }, express, router

### Community 123 - "receitaDespesaRoutes.js"
Cohesion: 0.40
Nodes (4): controller, { ensureAuth }, express, router

### Community 124 - "requisicoesRoutes.js"
Cohesion: 0.40
Nodes (4): { ensureAuth }, express, requisicoesController, router

### Community 125 - "Deploy por SFTP"
Cohesion: 0.50
Nodes (3): Acesso sem digitar senha, Configuracao, Deploy por SFTP

### Community 126 - "TSICTA — Referência de Colunas (Contas Bancárias Sankhya)"
Cohesion: 0.50
Nodes (3): Colunas completas, Observações críticas, TSICTA — Referência de Colunas (Contas Bancárias Sankhya)

### Community 127 - "4. Bootstrap — `app.js`"
Cohesion: 0.50
Nodes (4): 4.1 Middlewares globais, 4.2 Proteção de rotas, 4.3 Montagem dos routers (ordem = ordem de `app.use`), 4. Bootstrap — `app.js`

### Community 128 - "coletorRoutes.js"
Cohesion: 0.20
Nodes (8): postPdvLogin(), authenticatePdv(), db, generateToken(), jwt, authMiddleware, express, router

### Community 129 - "bcrypt"
Cohesion: 0.40
Nodes (4): ctrl, { ensureAuth }, express, router

### Community 133 - "dotenv"
Cohesion: 0.33
Nodes (5): dotenv, oracledb, dotenv, oracledb, Cria a tabela de receita manual se ela ainda não existir.

### Community 135 - "exceljs"
Cohesion: 0.42
Nodes (9): atualizarTotal(), bind(), confirmar(), container(), formulario(), modal(), render(), salvar() (+1 more)

### Community 138 - "multer"
Cohesion: 0.40
Nodes (4): analiseTransferenciasController, { ensureAuth }, express, router

### Community 139 - "path"
Cohesion: 0.27
Nodes (8): addIn(), apiDados(), db, numeros(), path, r2(), textos(), validData()

### Community 141 - "sqlite3"
Cohesion: 0.09
Nodes (29): bindsEmpresas(), CATEGORIAS, competenciaValida(), CREDITO_CLIENTE, db, detalhes(), EMPRESAS, empresasDaQuery() (+21 more)

### Community 147 - "fluxoCaixaRoutes.js"
Cohesion: 0.33
Nodes (5): controller, { ensureAuth }, express, receitaManual, router

### Community 148 - "fluxo-caixa-resumo.js"
Cohesion: 0.83
Nodes (3): atualizarTelaFluxoCaixa(), calcularDre(), carregarDre()

### Community 151 - "gerenciamentoUsuariosController.js"
Cohesion: 0.25
Nodes (5): SCREENS, db, screens(), { SCREENS, NO_ROLES, loadRules }, updateScreenRoles()

## Knowledge Gaps
- **577 isolated node(s):** `express`, `bodyParser`, `cookieParser`, `path`, `cors` (+572 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `faturamentoController.js` (4× useful, score=3.167109502)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ensureAuth()` connect `acompanhamentoFinanceiroRoutes.js` to `coletorRoutes.js`, `bcrypt`, `orcamentoOCRController.js`, `multer`, `baixaBoletosController.js`, `fluxoCaixaRoutes.js`, `authMiddleware.js`, `ensureAuth`, `calculadoraCustoRoutes.js`, `consultaProdutosRoutes.js`, `controleCartaoRoutes.js`, `faturamentoRoutes.js`, `transferenciasRoutes.js`, `acompanhamentoNotasRoutes.js`, `dreRoutes.js`, `entradaSaidaRoutes.js`, `markupRoutes.js`, `receitaDespesaRoutes.js`, `requisicoesRoutes.js`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `bootstrap-icons`, `cookie-parser`, `cors`, `dotenv`, `ejs`, `fs`, `jsonwebtoken`, `projeto`, `upload`, `gerenciamentoCategoriasController.js`, `express`, `acompanhamentoFinanceiroRoutes.js`, `body-parser`, `package.json`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._
- **What connects `express`, `bodyParser`, `cookieParser` to the rest of the system?**
  _577 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pos.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0726950354609929 - nodes in this community are weakly interconnected._
- **Should `ocr_boleto.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06033182503770739 - nodes in this community are weakly interconnected._
- **Should `faturamentoController.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10801393728222997 - nodes in this community are weakly interconnected._
- **Should `orcamentoOCRController.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06818181818181818 - nodes in this community are weakly interconnected._