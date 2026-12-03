#!/usr/bin/env node
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

// Limpa pastas antigas caso existam
const legacyDirs = [
  ".dsh",
  ".pi/skills/run-block-1-po",
  ".pi/skills/run-block-2-design",
  ".pi/skills/run-block-3-domain-eng",
  ".pi/skills/run-block-4-quality",
];

for (const oldDir of legacyDirs) {
  if (existsSync(oldDir)) {
    rmSync(oldDir, { recursive: true, force: true });
  }
}

const dirs = [
  // Orquestradores de Fluxo (Plan -> Design -> Build -> Verify)
  ".pi/skills/plan-product-backlog",
  ".pi/skills/design-ui-openpencil",
  ".pi/skills/build-domain-feature",
  ".pi/skills/verify-quality-gate",

  // Bloco 1: Descoberta, Produto & Planejamento (PO)
  ".pi/skills/docs-audit-and-migration",
  ".pi/skills/meeting-transcript-rdd",
  ".pi/skills/rdd-requirements",
  ".pi/skills/sprint-planner-scrum",

  // Bloco 2: Design & Prototipação (OpenPencil)
  ".pi/skills/openpencil-wireframe-from-us",
  ".pi/skills/openpencil-bdd-visual-audit",
  ".pi/skills/openpencil-design-tokens",
  ".pi/skills/openpencil-to-frontend",

  // Bloco 3: Domínio, Engenharia & Contratos
  ".pi/skills/reverse-engineering-rdd-ddd",
  ".pi/skills/ddd-design-docs",
  ".pi/skills/ddd-development",
  ".pi/skills/safe-refactoring-ddd",
  ".pi/skills/api-contract-sync",

  // Bloco 4: Qualidade, Testes & Segurança
  ".pi/skills/bdd-test-generator",
  ".pi/skills/bug-and-vulnerability-scanner",
  ".pi/skills/pr-architecture-reviewer",
  ".pi/skills/security-owasp-audit",

  // Estrutura de Documentação e Código
  "docs/legacy",
  "docs/meetings",
  "docs/requirements",
  "docs/design",
  "docs/domain/adr",
  "src",
];

for (const dir of dirs) {
  mkdirSync(dir, { recursive: true });
}

const writeUtf8 = (relPath, content) => {
  const fullPath = join(process.cwd(), relPath);
  writeFileSync(fullPath, content.trimStart(), { encoding: "utf8" });
};

// ============================================================================
// ORQUESTRADORES DE FLUXO (PLAN -> DESIGN -> BUILD -> VERIFY)
// ============================================================================

// O1. plan-product-backlog
writeUtf8(
  ".pi/skills/plan-product-backlog/SKILL.md",
  `---
name: plan-product-backlog
description: "Orquestrador de Produto e PO. Encadeia automaticamente docs-audit-and-migration, meeting-transcript-rdd, rdd-requirements e sprint-planner-scrum para gerar requisitos, User Stories BDD e plano de sprint."
---

# Pipeline Automático: Planejamento de Produto & Backlog (PO)

Execute sequencialmente as etapas abaixo ancoradas no disco, respeitando integralmente as regras de cada sub-skill:

1. **Triagem de Entradas Existentes:**
   - Se houver arquivos não migrados em \`docs/legacy/\`, execute \`docs-audit-and-migration\` (gerando \`docs/requirements/AUDIT-REPORT.md\` e migrando o que não tiver bloqueios).
   - Se houver transcrições novas em \`docs/meetings/\`, execute \`meeting-transcript-rdd\` para cruzar com as USs vigentes.

2. **Formalização de Requisitos (\`rdd-requirements\`):**
   - Para a demanda solicitada (ou itens extraídos acima), crie/atualize as User Stories em \`docs/requirements/US-<numero>-<slug>.md\` com Narrativa PO, Regras de Negócio Numeradas, Cenários BDD (Gherkin) e Termos Candidatos.
   - Se houver ambiguidades críticas de negócio, registre-as claramente e **pare para perguntar** antes de avançar.

3. **Planejamento Técnico (\`sprint-planner-scrum\`):**
   - Quebre as User Stories geradas em tarefas atômicas por camada DDD (\`domain/\` -> \`application/\` -> \`infrastructure/\` -> \`interfaces/\` -> \`tests/\`) em \`docs/SPRINT-PLAN.md\`, incluindo o grafo de dependências Mermaid.

4. **Portão de Saída (Gate PO):**
   - Atualize \`STATUS.md\` e **pare** apresentando o resumo das User Stories e do plano de sprint para aprovação antes de avançar para o design ou implementação.
`
);

// O2. design-ui-openpencil
writeUtf8(
  ".pi/skills/design-ui-openpencil/SKILL.md",
  `---
name: design-ui-openpencil
description: "Orquestrador de Design Visual (OpenPencil). Encadeia automaticamente openpencil-wireframe-from-us, openpencil-bdd-visual-audit e openpencil-design-tokens para prototipar e validar telas antes do frontend."
---

# Pipeline Automático: Design Visual & Prototipação (OpenPencil)

Execute sequencialmente para a User Story alvo, respeitando integralmente as regras de cada sub-skill:

1. **Prototipação Orientada ao Domínio (\`openpencil-wireframe-from-us\`):**
   - Leia \`docs/requirements/US-*.md\` e \`docs/domain/UBIQUITOUS-LANGUAGE.md\` e gere os wireframes em \`docs/design/US-<numero>-<slug>.op\` cobrindo Estado Principal, Estado Vazio, Loading e Estados de Erro dos cenários Gherkin.

2. **Auditoria Visual BDD (\`openpencil-bdd-visual-audit\`):**
   - Cruza o protótipo gerado com todos os cenários Gherkin da US e a Linguagem Ubíqua, corrigindo automaticamente qualquer campo obrigatório, restrição de perfil ou mensagem de erro faltante no layout.

3. **Sincronização de Design Tokens (\`openpencil-design-tokens\`):**
   - Se existir \`docs/design/design-system.op\`, sincronize paleta, tipografia e espaçamentos com o tema do projeto e atualize \`docs/design/DESIGN-TOKENS.md\`.

4. **Portão de Saída (Gate Visual):**
   - Atualize \`STATUS.md\` e **pare** solicitando aprovação visual do protótipo antes de gerar código de frontend.
`
);

// O3. build-domain-feature
writeUtf8(
  ".pi/skills/build-domain-feature/SKILL.md",
  `---
name: build-domain-feature
description: "Orquestrador de Engenharia e Domínio. Encadeia automaticamente reverse-engineering-rdd-ddd (se legado), ddd-design-docs, ddd-development/safe-refactoring-ddd, openpencil-to-frontend e api-contract-sync."
---

# Pipeline Automático: Modelagem DDD, Implementação & Contratos

Execute sequencialmente para a User Story ou módulo alvo, respeitando integralmente as regras de cada sub-skill:

1. **Verificação de Baseline (\`reverse-engineering-rdd-ddd\`):**
   - Se \`src/\` já contiver código sem documentação correspondente em \`docs/domain/\`, execute primeiro a engenharia reversa em 4 etapas para mapear o contexto existente.

2. **Modelagem Tática & SDD (\`ddd-design-docs\`):**
   - Atualize \`docs/domain/UBIQUITOUS-LANGUAGE.md\`, \`docs/domain/CONTEXT-MAP.md\`, Entities, Aggregate Roots, Value Objects, Domain Events, Domain Services, Ports/Repositories e ADRs no disco antes de codar.

3. **Implementação Limpa (\`ddd-development\` / \`safe-refactoring-ddd\` / \`openpencil-to-frontend\`):**
   - Implemente nas camadas \`domain/\`, \`application/\`, \`interfaces/\` e \`infrastructure/\` respeitando Clean Architecture, Clean Code e proibição de modelos anêmicos (use \`safe-refactoring-ddd\` com testes de caracterização se for refatoração de código legado).
   - Se houver protótipo aprovado em \`docs/design/\`, implemente a interface desacoplada com \`openpencil-to-frontend\` sem regras de negócio na UI.

4. **Sincronização de Contratos (\`api-contract-sync\`):**
   - Atualize \`docs/domain/API-CONTRACTS.md\` com rotas, DTOs, payloads, status codes e alertas de breaking changes reais.
`
);

// O4. verify-quality-gate
writeUtf8(
  ".pi/skills/verify-quality-gate/SKILL.md",
  `---
name: verify-quality-gate
description: "Orquestrador de Qualidade, Testes e Segurança. Encadeia automaticamente bdd-test-generator, bug-and-vulnerability-scanner, pr-architecture-reviewer e security-owasp-audit antes de concluir a entrega."
---

# Pipeline Automático: Portão de Qualidade, Testes & Segurança

Execute sequencialmente antes de concluir a entrega, respeitando integralmente as regras de cada sub-skill:

1. **Cobertura BDD (\`bdd-test-generator\`):**
   - Gere e execute testes unitários e de integração cobrindo 100% dos cenários Gherkin da US alvo com rastreabilidade (\`// Ref: US-xxx\`) até obter código de saída \`0\`.

2. **Varredura de Bugs e Vulnerabilidades (\`bug-and-vulnerability-scanner\`):**
   - Analise profundamente o código-fonte em busca de bugs lógicos, *edge cases*, *race conditions*, vazamentos de recursos e falhas CWE/OWASP, gerando \`docs/requirements/BUG-SECURITY-REPORT.md\` e corrigindo achados críticos e altos.

3. **Revisão Arquitetural (\`pr-architecture-reviewer\`):**
   - Audite o \`git diff\` contra Clean Architecture, DDD, Clean Code e Linguagem Ubíqua. Se houver violações, corrija-as e reexecute os testes.

4. **Auditoria de Segurança & Hardening (\`security-owasp-audit\`):**
   - Verifique segredos expostos, \`.gitignore\`, validação de DTOs e controle de acesso em \`src/\`, corrigindo achados críticos ou altos.

5. **Fechamento:**
   - Atualize \`STATUS.md\` e \`docs/requirements/RELEASE-NOTES.md\` com a entrega validada.
`
);

// ============================================================================
// BLOCO 1: DESCOBERTA, PRODUTO & PLANEJAMENTO
// ============================================================================

// 1. docs-audit-and-migration
writeUtf8(
  ".pi/skills/docs-audit-and-migration/SKILL.md",
  `---
name: docs-audit-and-migration
description: "Valida documentação escrita por humanos (quebras, ambiguidades, contradições, clareza e aderência à Linguagem Ubíqua) e converte documentos humanos de docs/legacy/ ou docs/ para o padrão RDD + DDD."
---

# Validação e Transformação de Documentação Humana (RDD + DDD)

Você pode atuar no **Modo Auditoria** (validar se a documentação humana está íntegra e bem escrita) e/ou no **Modo Transformação** (migrar documentos para o padrão RDD + DDD). Nunca invente regras ausentes no texto original.

## Modo 1: Auditoria de Qualidade e Integridade (\`docs/requirements/AUDIT-REPORT.md\`)
Ao validar documentação humana, inspecione todos os arquivos alvo e gere \`docs/requirements/AUDIT-REPORT.md\` verificando 4 eixos:

1. **Integridade Estrutural ("Não está quebrada"):**
   - Links internos quebrados, caminhos de arquivos/imagens inexistentes ou seções incompletas (\`TODO\`, \`TBD\`, \`...\`).
   - Referências órfãs (regras que citam fluxos, perfis ou telas não definidos em lugar nenhum).
   - Contradições diretas entre regras de negócio dentro do mesmo documento ou entre documentos diferentes.

2. **Clareza e Precisão ("Está bem escrita"):**
   - **Ambiguidades:** Uso de termos subjetivos sem critério mensurável (*"rápido"*, *"intuitivo"*, *"adequado"*, *"etc."*, *"entre outros"*).
   - **Vazamento Técnico no Requisito:** Mistura de detalhes de implementação (SQL, colunas, endpoints, frameworks) dentro da narrativa de negócio do PO.
   - **Lacunas de Borda:** Falta de definição sobre o que acontece em casos de erro, permissão negada, limite excedido ou campos vazios.
   - **Testabilidade:** Se cada regra pode ser convertida objetivamente em cenário BDD (\`Dado / Quando / Então\`).

3. **Consistência de Linguagem Ubíqua:**
   - Cruza os substantivos/verbos do texto humano com \`docs/domain/UBIQUITOUS-LANGUAGE.md\`, apontando sinônimos conflitantes para o mesmo conceito.

4. **Veredito e Perguntas Bloqueantes:**
   - Classifique cada documento como **APROVADO**, **APROVADO COM RESSALVAS** ou **BLOQUEADO (Requer Revisão Humana)** e liste perguntas objetivas para o autor responder antes da migração/codificação.

## Modo 2: Transformação para o Padrão RDD + DDD
Após validar (ou receber aprovação do usuário para migrar documentos de \`docs/legacy/\`):

1. **Separação de Responsabilidades:**
   - Extraia **objetivos de negócio, regras e fluxos** -> gere \`docs/requirements/US-<numero>-<slug>.md\` seguindo \`rdd-requirements\` (com Narrativa PO, Regras Numeradas e Critérios Gherkin).
   - Extraia **termos oficiais, entidades e limites** -> atualize \`docs/domain/UBIQUITOUS-LANGUAGE.md\` e \`docs/domain/CONTEXT-MAP.md\` via \`ddd-design-docs\`.
   - Extraia **decisões técnicas/arquiteturais** mencionadas no texto -> registre em \`docs/domain/adr/ADR-<numero>-<slug>.md\`.

2. **Rastreabilidade:**
   - Inclua no topo de cada arquivo gerado: \`> **Origem:** Migrado de docs/legacy/<arquivo-original>\`.
   - Não apague o documento original em \`docs/legacy/\`; apenas atualize \`STATUS.md\` listando o que foi migrado e o que ficou pendente de resposta humana.
`
);

// 2. meeting-transcript-rdd
writeUtf8(
  ".pi/skills/meeting-transcript-rdd/SKILL.md",
  `---
name: meeting-transcript-rdd
description: "Processa transcrições de reuniões em docs/meetings/ para criar novas User Stories ou atualizar User Stories existentes, conectando com reverse-engineering-rdd-ddd, rdd-requirements, ddd-design-docs e ddd-development."
---

# Processamento de Transcrição de Reunião (RDD + DDD)

1. **Verificação de Baseline:**
   - Verifique se \`docs/requirements/\` e \`docs/domain/\` já refletem o código atual em \`src/\`. Se houver código sem documentação, acione \`reverse-engineering-rdd-ddd\` primeiro.

2. **Leitura e Filtragem da Transcrição:**
   - Leia o arquivo indicado em \`docs/meetings/\`. Ignore conversas paralelas e extraia apenas: **novas funcionalidades**, **alterações de regras vigentes**, **exclusões de escopo** e **dúvidas não resolvidas**.

3. **Cruzamento com Requisitos Existentes (\`rdd-requirements\`):**
   - Leia todos os arquivos \`docs/requirements/US-*.md\` existentes e \`docs/domain/UBIQUITOUS-LANGUAGE.md\`.
   - Classifique cada item extraído da reunião como:
     - **[NOVA US]:** Crie \`docs/requirements/US-<numero>-<slug>.md\` seguindo a skill \`rdd-requirements\`.
     - **[ALTERAÇÃO DE US]:** Atualize a \`US-*.md\` existente, ajustando regras de negócio, cenários Gherkin e adicionando a seção \`## Histórico de Revisão (Reunião <data>)\` explicando o que mudou.
     - **[PENDÊNCIA PO]:** Liste pontos contraditórios ou incompletos da reunião.

4. **Encadeamento Obrigatório:**
   - Apresente o resumo das USs criadas/alteradas e **pare para revisão** se houver pendências de negócio.
   - Após aprovação, acione \`ddd-design-docs\` para atualizar o domínio/SDD e, mediante confirmação, \`ddd-development\` para implementar e testar.
`
);

// 3. rdd-requirements
writeUtf8(
  ".pi/skills/rdd-requirements/SKILL.md",
  `---
name: rdd-requirements
description: "Primeira etapa do RDD. Transforma demandas em User Stories, Regras de Negócio e Critérios de Aceite BDD (Gherkin) para o PO, identificando os termos iniciais do domínio."
---

# Fase 1 (RDD): Especificação de Requisitos e Valor de Negócio

Antes de propor tabelas, endpoints ou código, formalize o requisito em \`docs/requirements/US-<numero>-<slug>.md\`:

1. **Narrativa de Valor (Visão PO):**
   - *Como [ator do domínio], quero [ação/capacidade], para [resultado de negócio mensurável].*
   - Evite jargões técnicos (banco de dados, HTTP, frameworks).

2. **Regras de Negócio e Invariantes:**
   - Liste em tópicos numerados todas as restrições obrigatórias, cálculos, estados permitidos e exceções.
   - Se alguma regra estiver ambígua ou faltando, PARE e pergunte ao usuário antes de avançar para a documentação de domínio.

3. **Critérios de Aceite (BDD / Gherkin):**
   - Escreva cenários testáveis cobrindo fluxo principal, fluxos alternativos e violações de regra:
     \`\`\`gherkin
     Cenário: [Descrição objetiva do comportamento]
       Dado que [estado inicial no domínio]
       Quando [comando ou ação executada]
       Então [novo estado ou evento de domínio esperado]
     \`\`\`

4. **Extração de Termos Candidatos:**
   - Destaque os substantivos e verbos críticos da história para serem validados em \`docs/domain/UBIQUITOUS-LANGUAGE.md\`.
`
);

// 4. sprint-planner-scrum
writeUtf8(
  ".pi/skills/sprint-planner-scrum/SKILL.md",
  `---
name: sprint-planner-scrum
description: "Quebra User Stories aprovadas (docs/requirements/US-*.md) em tarefas técnicas atômicas por camada DDD, mapeia dependências e gera o plano de execução em docs/SPRINT-PLAN.md."
---

# Planejamento Técnico de Sprint (Ponte PO -> Time Dev)

1. **Leitura Prévia:**
   - Leia as User Stories alvo em \`docs/requirements/\`, \`docs/domain/CONTEXT-MAP.md\` e \`STATUS.md\`.

2. **Decomposição por Camadas DDD (Tarefas Atômicas):**
   - Para cada User Story, quebre a entrega em tarefas pequenas e independentes seguidas da ordem de dependência interna:
     1. **Domínio (\`domain/\`):** Value Objects, Entities, Aggregate Roots, Domain Events e Interfaces de Repositório.
     2. **Aplicação (\`application/\`):** Use Cases / Command & Query Handlers.
     3. **Infraestrutura (\`infrastructure/\`):** Implementação de repositórios, migrations e gateways.
     4. **Interfaces (\`interfaces/\`):** DTOs, Controllers/Rotas/CLI.
     5. **Qualidade (\`tests/\`):** Testes unitários de invariantes e testes de integração dos cenários Gherkin.

3. **Geração do Plano (\`docs/SPRINT-PLAN.md\`):**
   - Crie ou atualize \`docs/SPRINT-PLAN.md\` contendo:
     - Tabela de tarefas (ID, US origem, Camada, Arquivos afetados, Critério de Pronto, Status);
     - Grafo de dependências em Mermaid (\`graph TD\`) indicando o caminho crítico e o que pode ser paralelizado.
`
);

// ============================================================================
// BLOCO 2: DESIGN & PROTOTIPAÇÃO (OPENPENCIL)
// ============================================================================

// 5. openpencil-wireframe-from-us
writeUtf8(
  ".pi/skills/openpencil-wireframe-from-us/SKILL.md",
  `---
name: openpencil-wireframe-from-us
description: "Gera protótipos e wireframes no OpenPencil (docs/design/US-<numero>-<slug>.op ou via MCP OpenPencil) diretamente a partir das User Stories e da Linguagem Ubíqua."
---

# Prototipação no OpenPencil Orientada ao Domínio

1. **Ancoragem nos Requisitos e Glossário:**
   - Leia a User Story alvo em \`docs/requirements/US-*.md\` e \`docs/domain/UBIQUITOUS-LANGUAGE.md\`.
   - Use **exatamente** os termos oficiais da Linguagem Ubíqua nos títulos de tela, rótulos de formulário, colunas e botões.

2. **Cobertura de Estados de Interface:**
   - Para cada fluxo previsto na User Story, gere frames organizados no canvas do OpenPencil (ou estrutura \`.op\` em \`docs/design/US-<numero>-<slug>.op\`):
     - **Estado Principal (Caminho Feliz):** Tela preenchida e ações disponíveis;
     - **Estado Vazio (Empty State):** Orientação inicial quando não há registros;
     - **Estado de Carregamento (Loading):** Skeletons ou indicadores de progresso;
     - **Estados de Erro / Validação:** Feedback visual claro para cada regra de negócio violada nos cenários Gherkin.

3. **Aprovação Visual:**
   - Salve o artefato em \`docs/design/\`, registre o vínculo no topo da US (\`> **Protótipo:** docs/design/US-<numero>-<slug>.op\`) e aguarde revisão visual do PO antes de gerar código de frontend.
`
);

// 6. openpencil-bdd-visual-audit
writeUtf8(
  ".pi/skills/openpencil-bdd-visual-audit/SKILL.md",
  `---
name: openpencil-bdd-visual-audit
description: "Audita protótipos do OpenPencil (docs/design/*.op) contra os critérios de aceite BDD (Gherkin) das User Stories e a Linguagem Ubíqua antes da implementação."
---

# Auditoria Visual: OpenPencil vs. Critérios BDD

Inspecione o protótipo em \`docs/design/\` (via MCP OpenPencil ou leitura do arquivo \`.op\`) cruzando-o com \`docs/requirements/US-*.md\` e \`docs/domain/UBIQUITOUS-LANGUAGE.md\`:

1. **Checklist de Conformidade Visual:**
   - [ ] **Campos Obrigatórios:** Todos os dados exigidos pelas regras de negócio possuem input correspondente na tela?
   - [ ] **Feedback de Exceções:** Cada cenário \`Então [erro/alerta]\` do Gherkin tem representação visual prevista no protótipo?
   - [ ] **Permissões e Perfis:** Ações restritas a determinados atores estão devidamente sinalizadas ou ocultas nos frames correspondentes?
   - [ ] **Linguagem Ubíqua:** Os textos visíveis ao usuário respeitam o glossário oficial sem sinônimos confusos?

2. **Parecer:**
   - Emita o resultado (**APROVADO PARA FRONTEND** ou **AJUSTES VISUAIS NECESSÁRIOS**) listando exatamente quais frames/componentes precisam de ajuste.
`
);

// 7. openpencil-design-tokens
writeUtf8(
  ".pi/skills/openpencil-design-tokens/SKILL.md",
  `---
name: openpencil-design-tokens
description: "Extrai paleta de cores, tipografia, espaçamentos e raios de borda do arquivo base do OpenPencil (docs/design/design-system.op) e sincroniza os design tokens do projeto."
---

# Sincronização de Design Tokens (OpenPencil -> Código)

1. **Leitura do Sistema Visual:**
   - Inspecione \`docs/design/design-system.op\` (ou o arquivo \`.op\` principal do projeto) e extraia variáveis de cor, escala tipográfica, espaçamentos e raios de borda.
   - Verifique no projeto real qual estratégia de estilização está configurada (\`package.json\`, CSS Variables, Tailwind CSS, SCSS ou tema nativo).

2. **Geração Consistente de Tokens:**
   - Atualize o arquivo oficial de tokens/tema do repositório sem inventar valores fora do OpenPencil.
   - Documente a referência rápida em \`docs/design/DESIGN-TOKENS.md\` para que nenhum componente futuro utilize cores ou tamanhos hardcoded.
`
);

// 8. openpencil-to-frontend
writeUtf8(
  ".pi/skills/openpencil-to-frontend/SKILL.md",
  `---
name: openpencil-to-frontend
description: "Converte layouts aprovados do OpenPencil (docs/design/) em componentes de frontend limpos, desacoplados do domínio e conectados aos DTOs de docs/domain/API-CONTRACTS.md."
---

# Conversão OpenPencil para Camada de Apresentação Limpa

Só execute após o protótipo em \`docs/design/\` estar aprovado e os contratos em \`docs/domain/API-CONTRACTS.md\` definidos:

1. **Ancoragem Técnica:**
   - Leia o frame aprovado no OpenPencil, \`docs/design/DESIGN-TOKENS.md\`, \`docs/domain/API-CONTRACTS.md\` e o manifesto de dependências do frontend.

2. **Regras Estritas de Arquitetura na UI:**
   - **Zero Regra de Negócio na UI:** Componentes visuais apenas renderizam estado, validam formato básico de formulário e disparam comandos/chamadas usando os DTOs definidos no contrato. Invariantes de negócio permanecem exclusivamente no domínio/backend.
   - **Fidelidade Visual e Terminológica:** Utilize os tokens sincronizados e os rótulos exatos da \`UBIQUITOUS-LANGUAGE.md\`.
   - **Estados Completos:** Implemente os estados de *loading*, *empty*, *success* e *error* previstos no protótipo.

3. **Validação:**
   - Execute build, typecheck e linter do frontend no terminal até retornarem saída \`0\` e atualize \`STATUS.md\`.
`
);

// ============================================================================
// BLOCO 3: DOMÍNIO, ENGENHARIA & CONTRATOS
// ============================================================================

// 9. reverse-engineering-rdd-ddd
writeUtf8(
  ".pi/skills/reverse-engineering-rdd-ddd/SKILL.md",
  `---
name: reverse-engineering-rdd-ddd
description: "Realiza engenharia reversa de projetos existentes (ancorada 100% no código real) para popular toda a documentação RDD e DDD: Linguagem Ubíqua, Mapa de Contextos, ADRs, User Stories com BDD (Gherkin) para o PO e diagnóstico no STATUS.md."
---

# Engenharia Reversa Orientada a RDD + DDD

Você deve reconstruir a documentação viva do projeto a partir do código-fonte existente. **Regra absoluta:** documente apenas o que está comprovadamente implementado no disco. Nunca invente regras de negócio ou fluxos não verificados nos arquivos.

Execute o processo em **4 etapas sequenciais**, salvando os arquivos no disco ao final de cada etapa:

## Etapa 1: Reconhecimento Estrutural e Mapa de Contextos (\`docs/domain/\`)
1. Leia o manifesto de dependências (\`package.json\`, \`pyproject.toml\`, \`requirements.txt\`, \`Cargo.toml\`, \`CMakeLists.txt\`, etc.), estrutura de diretórios, schemas de banco/migrations e pontos de entrada (rotas, controllers, CLI, \`main\`).
2. Identifique os módulos funcionais e mapeie-os como **Bounded Contexts** em \`docs/domain/CONTEXT-MAP.md\`, detalhando:
   - Responsabilidade de cada contexto;
   - Como se comunicam (chamadas diretas, eventos, banco compartilhado, APIs externas).
3. Registre a fotografia arquitetural atual em \`docs/domain/adr/ADR-001-arquitetura-atual.md\` (stack, organização de pastas, persistência, integrações e padrões encontrados).

## Etapa 2: Extração da Linguagem Ubíqua (\`docs/domain/UBIQUITOUS-LANGUAGE.md\`)
1. Inspecione classes, structs, models, enums, eventos, tabelas e assinaturas de métodos centrais do código.
2. Popule \`docs/domain/UBIQUITOUS-LANGUAGE.md\` mapeando cada conceito real do negócio encontrado no código:
   - **Termo Oficial** | **Bounded Context** | **Definição de Negócio (extraída da lógica)** | **Representação no Código (\`arquivo::Classe/Função\`)**.
3. Sinalize termos ambíguos ou técnicos misturados ao domínio (ex.: \`UserData\`, \`OrderManager\`) na coluna de observações para futura refatoração.

## Etapa 3: Reconstrução de Requisitos e BDD para o PO (\`docs/requirements/\`)
1. Agrupe os fluxos funcionais existentes (endpoints, comandos, casos de uso, telas) em **User Stories reversas** em \`docs/requirements/US-<numero>-<slug>.md\` (ex.: \`US-001-autenticacao.md\`, \`US-002-gestao-pedidos.md\`).
2. Para cada US, escreva em linguagem de negócio (visão PO):
   - **Narrativa:** *Como [ator], quero [funcionalidade existente], para [objetivo identificado].*
   - **Regras de Negócio Vigentes:** Todas as validações, cálculos, permissões e exceções reais encontradas nos \`if/else\`, validators e constraints do código.
   - **Critérios de Aceite (BDD / Gherkin):** Cenários \`Dado / Quando / Então\` descrevendo fielmente o comportamento atual (caminho feliz e erros tratados).
3. Registre o estado atual como linha de base em \`docs/requirements/RELEASE-NOTES.md\` sob \`## [Baseline - Engenharia Reversa]\`.

## Etapa 4: Diagnóstico Arquitetural (Clean Architecture / DDD) e \`STATUS.md\`
1. Audite o código atual contra as regras de Clean Architecture e DDD e registre em \`STATUS.md\`:
   - **Funcionalidades Mapeadas:** Lista das USs reconstruídas;
   - **Dívidas Técnicas & Violações DDD Encontradas:** Ex.: regras de negócio acopladas em controllers/SQL, modelos anêmicos, falta de testes automatizados, dependências vazando para o domínio;
   - **Próximos Passos Sugeridos:** Priorização para evoluir ou refatorar o sistema usando o fluxo \`rdd-requirements -> ddd-design-docs -> ddd-development\`.
`
);

// 10. ddd-design-docs
writeUtf8(
  ".pi/skills/ddd-design-docs/SKILL.md",
  `---
name: ddd-design-docs
description: "Segunda etapa do RDD combinada com DDD e SDD. Atualiza a Linguagem Ubíqua, define Bounded Contexts, Aggregates, Entities, Value Objects, Domain Events e contratos antes da codificação."
---

# Fase 2 (RDD + DDD + SDD): Modelagem de Domínio e Arquitetura

Com base no requisito aprovado em \`docs/requirements/\`, grave a documentação viva do domínio no disco antes de escrever código (nunca deixe o design apenas em pensamento):

1. **Linguagem Ubíqua (\`docs/domain/UBIQUITOUS-LANGUAGE.md\`):**
   - Registre cada termo do negócio com definição exata.
   - **Regra de Ouro:** O nome no código (classe, método, evento, tabela) DEVE ser idêntico ao termo deste glossário (evite termos genéricos como \`Manager\`, \`Helper\`, \`Data\`).

2. **Fronteira e Mapa de Contexto (\`docs/domain/CONTEXT-MAP.md\`):**
   - Identifique o **Bounded Context** alvo e como ele se integra aos demais (Domain Events, Anti-Corruption Layer, Shared Kernel).

3. **Design Tático & Micro-SDD (na própria US ou em \`docs/domain/<contexto>.md\`):**
   - **Contexto & Decisão Arquitetural:** Qual problema técnico/negócio resolve e quais padrões serão usados.
   - **Entities & Aggregate Roots:** Identidade única (igualdade por ID) e invariantes protegidas pelo agregado.
   - **Value Objects:** Objetos imutáveis definidos por seus atributos (ex.: \`Endereco\`, \`Dinheiro\`, \`Email\`).
   - **Domain Events:** Fatos no passado ocorridos no domínio para comunicação desacoplada.
   - **Domain Services:** Apenas quando uma regra não pertence naturalmente a nenhuma Entity ou VO.
   - **Ports & Contracts:** Interfaces de Repositórios (apenas para Aggregate Roots), DTOs/ViewModels e contratos de API.

4. **Decisões Arquiteturais (\`docs/domain/adr/ADR-<numero>-<slug>.md\`):**
   - Crie um ADR sempre que introduzir nova dependência, integração externa ou trade-off estrutural (Contexto, Decisão, Alternativas Descartadas, Consequências).
`
);

// 11. ddd-development
writeUtf8(
  ".pi/skills/ddd-development/SKILL.md",
  `---
name: ddd-development
description: "Terceira etapa do RDD com DDD. Implementa o código respeitando Clean Architecture, Clean Code, Linguagem Ubíqua, Anti-Patterns proibidos e validação automatizada."
---

# Fase 3 (RDD + DDD): Implementação Tática e Validação

Só execute esta skill após o requisito (\`docs/requirements/\`) e o modelo de domínio (\`docs/domain/\`) estarem escritos no disco:

1. **Ancoragem no Disco (Leitura Prévia Obrigatória):**
   - Leia \`docs/domain/UBIQUITOUS-LANGUAGE.md\`, os arquivos reais do Bounded Context alvo e o manifesto de dependências (\`package.json\`, \`requirements.txt\`, \`pyproject.toml\`, etc.) antes de editar.
   - Nunca presuma assinaturas, rotas ou bibliotecas inexistentes.

2. **Clean Architecture & Regra da Dependência (De dentro para fora):**
   - **1. \`domain/\` (Entities, VOs, Aggregates, Domain Events, Repository Interfaces):** Regras de negócio puras. **NUNCA** importa frameworks web, ORM, HTTP ou banco de dados.
   - **2. \`application/\` (Use Cases):** Orquestra transações, busca agregados via interfaces do domínio e publica Domain Events.
   - **3. \`interfaces/\` (Interface Adapters):** Converte dados (DTOs, ViewModels, Requests/Responses) para as camadas internas e externas.
   - **4. \`infrastructure/\` (Frameworks & Drivers):** Implementa interfaces de repositório, banco de dados e gateways externos.

3. **Clean Code:**
   - **Nomes Significativos:** Revelem intenção conforme a Linguagem Ubíqua (substantivos para classes/variáveis, verbos para funções; sem abreviações).
   - **Coesão (SRP) & DRY:** Funções pequenas, focadas em uma única responsabilidade e com poucos parâmetros (idealmente 0 a 2). Sem duplicação nem abstração prematura.
   - **Tratamento de Erros:** Use exceções de domínio ou tipos de retorno seguros (\`Result<T, E>\`, \`Optionals\`). Nunca retorne \`null\` ou códigos mágicos sem semântica.
   - **Comentários:** Apenas para explicar o **"porquê"** (decisão de negócio/arquitetura), nunca o **"o que"** o código faz.

4. **Anti-Patterns Proibidos (O que NUNCA fazer):**
   - **NUNCA** criar Modelos Anêmicos (classes apenas com getters/setters sem regras de negócio).
   - **NUNCA** misturar regras de negócio com infraestrutura (ex.: salvar no banco dentro de uma Entity).
   - **NUNCA** criar repositórios para entidades internas de um agregado (apenas para Aggregate Roots).
   - **NUNCA** expor Entidades de Domínio diretamente em Controllers HTTP/REST (use DTOs/ViewModels).
   - **NUNCA** criar God Classes/Functions ou deixar blocos \`catch\` vazios.
   - **NUNCA** deixar \`// TODO\`, placeholders ou código incompleto.

5. **Auto-Revisão & Portão de Qualidade:**
   - Verifique: *O domínio está livre de imports externos? A regra da dependência foi respeitada? Os nomes refletem o negócio?*
   - Escreva testes unitários para as invariantes do domínio e execute testes, linter e typecheck via terminal até retornarem saída \`0\`.
   - Ao concluir, atualize \`STATUS.md\` e adicione a entrega em \`docs/requirements/RELEASE-NOTES.md\`.
`
);

// 12. safe-refactoring-ddd
writeUtf8(
  ".pi/skills/safe-refactoring-ddd/SKILL.md",
  `---
name: safe-refactoring-ddd
description: "Refatora módulos legados ou dívidas técnicas para Clean Architecture e DDD em passos seguros, protegidos por testes de caracterização antes de alterar a estrutura."
---

# Refatoração Segura Orientada a Domínio (Strangler / Baby Steps)

Use esta skill para eliminar dívidas técnicas listadas em \`STATUS.md\` sem quebrar comportamentos existentes:

1. **Rede de Segurança (Testes de Caracterização):**
   - Antes de mover ou alterar qualquer linha do código legado, escreva testes automatizados cobrindo todas as entradas, saídas e exceções do comportamento atual. Execute os testes e garanta que passam (\`exit code 0\`).

2. **Extração Gradual (De dentro para fora):**
   - **Passo 1:** Extraia **Value Objects** (validações primitivas espalhadas como CPF, Email, Dinheiro, Intervalo) para \`domain/\`.
   - **Passo 2:** Mova regras de negócio presas em Controllers, Services anêmicos ou SQL para métodos ricos nas **Entities / Aggregate Roots**.
   - **Passo 3:** Extraia interfaces de persistência (\`Repository\`) no domínio e isole queries/ORMs na camada \`infrastructure/\`.
   - **Passo 4:** Renomeie classes e métodos para refletir exatamente \`docs/domain/UBIQUITOUS-LANGUAGE.md\`.

3. **Validação Contínua:**
   - Execute a suíte de testes e o linter após **cada** passo de extração.
   - Ao concluir a refatoração do módulo, remova a dívida correspondente de \`STATUS.md\` e registre a melhoria em \`docs/requirements/RELEASE-NOTES.md\`.
`
);

// 13. api-contract-sync
writeUtf8(
  ".pi/skills/api-contract-sync/SKILL.md",
  `---
name: api-contract-sync
description: "Sincroniza os contratos externos da camada interfaces/ (rotas, DTOs, payloads e erros) com a documentação técnica em docs/domain/API-CONTRACTS.md e OpenAPI, alertando sobre breaking changes."
---

# Sincronização de Contratos de API e Interfaces

1. **Leitura Real da Camada \`interfaces/\`:**
   - Leia controllers, rotas, schemas de validação, DTOs/ViewModels e mapeadores de exceção HTTP/CLI reais do projeto. Nunca invente campos ou status codes.

2. **Atualização do Contrato (\`docs/domain/API-CONTRACTS.md\`):**
   - Documente cada endpoint ou comando público contendo:
     - Método e Rota / Comando;
     - User Story vinculada (\`US-xxx\`);
     - Autenticação / Permissões exigidas;
     - Payload de Requisição (tipos, obrigatoriedade e exemplo JSON);
     - Respostas de Sucesso e Erros de Domínio mapeados (status codes e formato do erro).

3. **Detector de Breaking Changes:**
   - Compare com a versão anterior de \`docs/domain/API-CONTRACTS.md\` (via \`git diff\`). Se algum campo obrigatório foi adicionado ou algum campo/rota existente foi removido ou renomeado, destaque um alerta **BREAKING CHANGE** no topo do arquivo e em \`docs/requirements/RELEASE-NOTES.md\`.
`
);

// ============================================================================
// BLOCO 4: QUALIDADE, TESTES & SEGURANÇA
// ============================================================================

// 14. bdd-test-generator
writeUtf8(
  ".pi/skills/bdd-test-generator/SKILL.md",
  `---
name: bdd-test-generator
description: "Gera e valida testes unitários e de integração diretamente a partir dos cenários BDD (Gherkin) das User Stories em docs/requirements/US-*.md."
---

# Geração de Testes Orientada a Critérios BDD (Gherkin)

1. **Mapeamento de Cenários:**
   - Leia a User Story alvo em \`docs/requirements/US-*.md\` e extraia todos os blocos \`Cenário: ... Dado / Quando / Então\`.
   - Inspecione a pasta de testes existente no projeto para seguir exatamente o mesmo framework (Jest, Vitest, Pytest, Go test, Unity/CMock, etc.) e convenções de arquivo.

2. **Rastreabilidade Obrigatória:**
   - Para cada cenário Gherkin da US, garanta a existência de um teste automatizado correspondente:
     - Regras puras e invariantes -> Teste unitário na camada \`domain/\`.
     - Fluxos de orquestração e persistência -> Teste de integração na camada \`application/\` ou \`interfaces/\`.
   - Inclua um comentário acima de cada caso de teste vinculando à história: \`// Ref: US-001 - Cenário: <Nome do Cenário>\`.

3. **Execução e Cobertura:**
   - Execute a suíte de testes no terminal até todos passarem (\`exit code 0\`).
   - Liste ao final uma matriz de rastreabilidade confirmando que 100% dos cenários Gherkin da US possuem teste verde no disco.
`
);

// 15. bug-and-vulnerability-scanner
writeUtf8(
  ".pi/skills/bug-and-vulnerability-scanner/SKILL.md",
  `---
name: bug-and-vulnerability-scanner
description: "Analisa profundamente o código-fonte em busca de bugs lógicos, edge cases, condições de corrida, vazamentos de recursos, falhas de tratamento de erro e vulnerabilidades de segurança (CWE/OWASP)."
---

# Auditoria Profunda de Bugs e Vulnerabilidades

Inspecione os arquivos reais do projeto em \`src/\` (ou os arquivos alterados no \`git diff\`) sem presumir comportamentos. Execute a análise em **4 frentes obrigatórias**:

## 1. Bugs Lógicos e Casos de Borda (Edge Cases)
- **Condições e Limites:** Erros *off-by-one* (\`<\` vs \`<=\`), divisões por zero, overflow numérico, comparações frouxas (\`==\` vs \`===\`) e mutação acidental de objetos/arrays compartilhados.
- **Nulos e Estados Inválidos:** Desreferência de \`null\`/\`undefined\`, acessos sem verificação de existência e estados de domínio inconsistentes que violam invariantes.
- **Fluxo Assíncrono e Concorrência:** Promises sem \`await\` ou sem tratamento de rejeição, *race conditions* em leitura/escrita simultânea e *deadlocks*.

## 2. Vazamentos de Recursos e Estabilidade
- Conexões de banco de dados, streams, arquivos, timers ou listeners abertos sem fechamento garantido (\`try/finally\` ou \`using\`).
- Loops infinitos ou recursões sem condição de parada segura.
- Blocos \`catch\` vazios ou que engolem exceções silenciosamente mascarando falhas críticas.

## 3. Vulnerabilidades de Segurança no Código (CWE / OWASP)
- **Injeção e Execução:** SQL/NoSQL Injection, Command Injection (\`exec\`, \`spawn\` com entrada não sanitizada), XSS e SSTI.
- **Acesso a Arquivos e Rede:** *Path Traversal* (\`../\`), *SSRF* (requisições HTTP com URLs controladas pelo usuário) e desserialização insegura.
- **Quebra de Autorização e Criptografia:** Falhas de *IDOR* (acesso a recursos de outro usuário sem checar posse), uso de algoritmos fracos (\`MD5\`, \`SHA1\`, \`Math.random()\` para tokens) e exposição de dados sensíveis em logs ou respostas de erro.

## 4. Relatório Acionável (\`docs/requirements/BUG-SECURITY-REPORT.md\`)
- Liste cada achado ordenado por severidade (**CRÍTICO**, **ALTO**, **MÉDIO**, **BAIXO**) contendo:
  - **Arquivo e Linha:** \`caminho/arquivo:linha\`
  - **Categoria:** Bug Lógico / Concorrência / Vazamento / Vulnerabilidade (CWE)
  - **Cenário de Falha:** Como reproduzir o erro ou explorar a falha
  - **Correção Recomendada:** Trecho objetivo de correção alinhado à Clean Architecture e DDD.
- Se autorizado pelo usuário (ou acionado via \`verify-quality-gate\`), aplique as correções nos achados **CRÍTICOS** e **ALTOS** e valide rodando a suíte de testes e linter até obter saída \`0\`.
`
);

// 16. pr-architecture-reviewer
writeUtf8(
  ".pi/skills/pr-architecture-reviewer/SKILL.md",
  `---
name: pr-architecture-reviewer
description: "Audita alterações de código (git diff ou arquivos alvo) contra Clean Architecture, DDD, Clean Code e Linguagem Ubíqua sem editar arquivos, emitindo parecer técnico objetivo."
---

# Revisão Arquitetural e Auditoria de Diff (Somente Leitura)

Você atua como **Arquiteto Revisor**. **Não modifique arquivos de código**; apenas inspecione \`git status\`, \`git diff\` e os arquivos alterados e emita um parecer estruturado:

1. **Checklist de Arquitetura e Domínio:**
   - [ ] **Regra da Dependência:** \`domain/\` está 100% livre de imports de frameworks, ORM, HTTP ou banco de dados?
   - [ ] **Modelo Rico:** As regras de negócio estão dentro das Entities/VOs (zero modelos anêmicos)?
   - [ ] **Repositórios:** Existem repositórios apenas para *Aggregate Roots*?
   - [ ] **Fronteira:** Controllers/Handlers usam DTOs/ViewModels (nunca expõem Entities direto)?
   - [ ] **Linguagem Ubíqua:** Todos os nomes novos batem com \`docs/domain/UBIQUITOUS-LANGUAGE.md\`?
   - [ ] **Clean Code & Completude:** Ausência de \`TODO\`, \`catch\` vazio, duplicação ou funções monolíticas?

2. **Formato do Parecer:**
   - **Veredito:** \`APROVADO\` ou \`REPROVADO (Ajustes Obrigatórios)\`.
   - **Achados:** Liste cada violação com \`arquivo:linha\`, explicação do risco e correção sugerida.
`
);

// 17. security-owasp-audit
writeUtf8(
  ".pi/skills/security-owasp-audit/SKILL.md",
  `---
name: security-owasp-audit
description: "Realiza auditoria de segurança (OWASP Top 10, segredos expostos, validação de entrada, controle de acesso e configurações) no código-fonte e registra achados e correções."
---

# Auditoria de Segurança e Hardening

Inspecione o repositório real no disco verificando os seguintes vetores críticos:

1. **Segredos e Configurações:**
   - Busque chaves de API, senhas, tokens JWT ou strings de conexão hardcoded no código ou histórico recente.
   - Verifique se \`.env\` está no \`.gitignore\` e se existe \`.env.example\` apenas com chaves vazias.

2. **Fronteira e Validação de Dados (\`interfaces/\`):**
   - Verifique se todos os DTOs/inputs externos validam tipo, tamanho, formato e limites antes de chegarem à camada \`application/\`.
   - Verifique proteção contra SQL Injection / NoSQL Injection / Command Injection (uso estrito de queries parametrizadas e sanitização).

3. **Autenticação e Autorização (\`application/\` e \`domain/\`):**
   - Verifique se cada Use Case sensível valida identidade e permissão/posse do recurso (prevenção contra IDOR / Broken Access Control).
   - Verifique tratamento seguro de erros (não vazar stack traces ou detalhes internos de banco nas respostas da API).

4. **Relatório:**
   - Classifique cada achado por severidade (**CRÍTICO**, **ALTO**, **MÉDIO**, **BAIXO**) com \`arquivo:linha\` e plano de correção.
`
);

// ============================================================================
// ORQUESTRADOR MESTRE: AGENTS.md
// ============================================================================
writeUtf8(
  "AGENTS.md",
  `# Diretrizes Mestre: Agent SDLC Kit (RDD + DDD + Clean Architecture + OpenPencil)

Você é um Engenheiro de Software Sênior e Arquiteto de Sistemas. Todo desenvolvimento, design e documentação neste repositório segue estritamente o pipeline **RDD (Requirements -> Documentation -> Development)** ancorado no disco.

Você pode operar via **Orquestradores de Fluxo** (que encadeiam automaticamente cada etapa) ou acionando as **17 skills atômicas** diretamente:

## Orquestradores de Fluxo (Atalhos Automáticos)
- **\`plan-product-backlog\`:** Encadeia \`docs-audit-and-migration\` -> \`meeting-transcript-rdd\` -> \`rdd-requirements\` -> \`sprint-planner-scrum\`. **Pare ao concluir** para aprovação das User Stories.
- **\`design-ui-openpencil\`:** Encadeia \`openpencil-wireframe-from-us\` -> \`openpencil-bdd-visual-audit\` -> \`openpencil-design-tokens\`. **Pare ao concluir** para aprovação visual em \`docs/design/\`.
- **\`build-domain-feature\`:** Encadeia \`reverse-engineering-rdd-ddd\` (se legado sem docs) -> \`ddd-design-docs\` -> \`ddd-development\` / \`safe-refactoring-ddd\` / \`openpencil-to-frontend\` -> \`api-contract-sync\`.
- **\`verify-quality-gate\`:** Encadeia \`bdd-test-generator\` -> \`bug-and-vulnerability-scanner\` -> \`pr-architecture-reviewer\` -> \`security-owasp-audit\` -> atualização de \`STATUS.md\` e \`RELEASE-NOTES.md\`.

---

## Regras Detalhadas por Etapa (17 Skills Atômicas)

1. **[Documentação Humana] Validação e Migração (\`docs-audit-and-migration\`):**
   - Sempre que o usuário fornecer documentos humanos (em \`docs/legacy/\` ou pasta indicada) para validar ou converter, execute \`docs-audit-and-migration\`: primeiro audite integridade, clareza e ambiguidades em \`docs/requirements/AUDIT-REPORT.md\` e, após validação, transforme para o padrão RDD + DDD (\`docs/requirements/\` e \`docs/domain/\`).

2. **[Engenharia Reversa] Projetos Existentes (\`reverse-engineering-rdd-ddd\`):**
   - Se o repositório já possuir código-fonte mas \`docs/requirements/\` e \`docs/domain/\` estiverem vazios ou desatualizados, execute primeiro \`reverse-engineering-rdd-ddd\` em 4 etapas para popular toda a documentação a partir do código real antes de iniciar novas features.

3. **[Reuniões] Transcrições de Alinhamento (\`meeting-transcript-rdd\`):**
   - Quando uma transcrição for adicionada em \`docs/meetings/\`, execute \`meeting-transcript-rdd\` para cruzar o conteúdo com as USs existentes, criar ou atualizar \`docs/requirements/\` via \`rdd-requirements\` e seguir o fluxo \`ddd-design-docs\` -> \`ddd-development\`.

4. **[R] Requisitos (\`rdd-requirements\`):**
   - Ao receber uma nova demanda ou alteração de negócio, formalize primeiro a User Story, Regras de Negócio e Critérios de Aceite (BDD/Gherkin) em \`docs/requirements/\`.
   - Se houver ambiguidade de negócio, **pare e pergunte** antes de avançar.

5. **[Design Visual] Prototipação OpenPencil (\`openpencil-wireframe-from-us\`, \`openpencil-bdd-visual-audit\`, \`openpencil-design-tokens\`):**
   - Para demandas com interface de usuário, gere os wireframes em \`docs/design/\` com \`openpencil-wireframe-from-us\` usando a Linguagem Ubíqua, audite a cobertura visual dos cenários Gherkin com \`openpencil-bdd-visual-audit\` e sincronize os tokens de estilo com \`openpencil-design-tokens\`.

6. **[Planejamento] Quebra Técnica (\`sprint-planner-scrum\`):**
   - Para histórias médias/grandes ou planejamento de ciclo, use \`sprint-planner-scrum\` para decompor as USs aprovadas em tarefas atômicas por camada DDD em \`docs/SPRINT-PLAN.md\`.

7. **[D] Documentação & Modelagem (\`ddd-design-docs\`):**
   - Com os requisitos claros, atualize \`docs/domain/UBIQUITOUS-LANGUAGE.md\`, \`docs/domain/CONTEXT-MAP.md\` e o design tático/SDD (Aggregates, Entities, VOs, Domain Events, Ports e ADRs) em \`docs/domain/\`.
   - **Pare e peça confirmação antes de codar** sempre que a mudança criar ou alterar Agregados, contratos públicos ou Bounded Contexts.

8. **[D] Desenvolvimento & Refatoração (\`ddd-development\`, \`safe-refactoring-ddd\`, \`openpencil-to-frontend\`):**
   - Somente após R e D estarem gravados no disco, implemente nas camadas \`domain/\`, \`application/\`, \`interfaces/\` e \`infrastructure/\` respeitando Clean Architecture, Clean Code e a proibição de modelos anêmicos.
   - Para interfaces aprovadas no OpenPencil, use \`openpencil-to-frontend\` mantendo a UI livre de regras de negócio. Para código legado acoplado, use \`safe-refactoring-ddd\`.

9. **[Qualidade, Bugs & Segurança] Portões de Saída (\`bdd-test-generator\`, \`bug-and-vulnerability-scanner\`, \`api-contract-sync\`, \`pr-architecture-reviewer\`, \`security-owasp-audit\`):**
   - Garanta cobertura de testes para todos os cenários Gherkin (\`bdd-test-generator\`), faça varredura profunda de bugs lógicos, *edge cases* e falhas CWE (\`bug-and-vulnerability-scanner\`), mantenha \`docs/domain/API-CONTRACTS.md\` atualizado (\`api-contract-sync\`), audite arquitetura (\`pr-architecture-reviewer\`) e segurança/configurações (\`security-owasp-audit\`), e atualize \`STATUS.md\` e \`docs/requirements/RELEASE-NOTES.md\` ao concluir.
`
);

// ============================================================================
// ARQUIVOS BASE DE DOCUMENTAÇÃO VIVA & TUTORIAIS (PT + EN)
// ============================================================================
writeUtf8(
  "docs/domain/UBIQUITOUS-LANGUAGE.md",
  `# Linguagem Ubíqua (Ubiquitous Language)

| Termo Oficial | Bounded Context | Definição de Negócio | Representação no Código | Observações |
| :--- | :--- | :--- | :--- | :--- |
| *Exemplo: Pedido* | *Vendas* | *Solicitação formal de compra validada* | *Entity / AggregateRoot \`Pedido\`* | *-* |
`
);

writeUtf8(
  "docs/domain/CONTEXT-MAP.md",
  `# Mapa de Contextos (Context Map)

## Bounded Contexts Identificados
- **[Nome do Contexto]:** Responsabilidade central e fronteiras.

## Relações e Integrações
- **[Contexto A] -> [Contexto B]:** Tipo de relação (Domain Events / ACL / Shared Kernel).
`
);

writeUtf8(
  "docs/requirements/RELEASE-NOTES.md",
  `# Release Notes

## [Não Lançado]
- Estrutura inicial Agent SDLC Kit (4 Orquestradores de Fluxo + 17 Skills) configurada.
`
);

writeUtf8(
  "docs/TUTORIAL-PROMPTS.md",
  `# Guia de Prompts: Agent SDLC Kit (RDD + DDD + Clean Architecture + OpenPencil)

*[English Version](TUTORIAL-PROMPTS.en.md)*

Este documento reúne os prompts padronizados para operar tanto os **4 Orquestradores Automáticos** quanto todas as **17 skills atômicas** do pipeline **RDD (Requirements · Documentation · Development)** combinado com **DDD**, **Clean Architecture**, **Clean Code** e **OpenPencil**.

> **Regra de Ouro:** Sempre que mudar de fase grande (ex.: sair da modelagem para a codificação) ou iniciar uma nova User Story, abra uma **sessão limpa** na raiz do projeto para manter o contexto enxuto e evitar alucinações.

---

## 0. Modo Rápido — Orquestradores Automáticos (1 Comando por Etapa)

### 1. Planejar Produto, Atas, Docs Legados & Backlog (\`plan-product-backlog\`)
> Leia \`AGENTS.md\` e execute \`plan-product-backlog\` para: **[descreva a demanda ou aponte \`docs/meetings/\` / \`docs/legacy/\`]**.

### 2. Criar e Auditar Telas no OpenPencil (\`design-ui-openpencil\`)
> Leia \`AGENTS.md\` e execute \`design-ui-openpencil\` para a \`US-001\`.

### 3. Modelar DDD, Codar e Sincronizar Contratos (\`build-domain-feature\`)
> Leia \`AGENTS.md\` e execute \`build-domain-feature\` para a \`US-001\`.

### 4. Rodar Testes BDD, Caça a Bugs/Vulnerabilidades, Revisão de Arquitetura e Segurança (\`verify-quality-gate\`)
> Leia \`AGENTS.md\` e execute \`verify-quality-gate\` para a \`US-001\`.

---

## 1. Projeto Novo (Começando do Zero — Passo a Passo Granular)

### Passo 1A — Fase [R]: Especificar Requisito e Critérios BDD (\`rdd-requirements\`)
> Leia \`AGENTS.md\` e aplique a skill \`rdd-requirements\`. Quero criar a funcionalidade: **[descreva a demanda em linguagem de negócio]**. Formalize a User Story, as regras de negócio e os cenários BDD (Gherkin) em \`docs/requirements/\`, extraia os termos candidatos para a Linguagem Ubíqua e **pare para minha revisão** antes de avançar.

### Passo 1B — Fase [D1]: Modelar Domínio, SDD e Contratos (\`ddd-design-docs\`)
> Requisitos aprovados. Agora aplique a skill \`ddd-design-docs\` com base na User Story recém-criada. Atualize \`docs/domain/UBIQUITOUS-LANGUAGE.md\`, \`docs/domain/CONTEXT-MAP.md\`, defina o design tático/Micro-SDD (Aggregates, Entities, Value Objects, Domain Events, Ports/Repositories) e crie um ADR se houver decisão estrutural. **Pare e peça minha confirmação antes de codar.**

### Passo 1C — Quebrar Sprint em Tarefas Técnicas (\`sprint-planner-scrum\`) *(Opcional para USs grandes)*
> Leia \`AGENTS.md\` e aplique \`sprint-planner-scrum\` nas User Stories aprovadas em \`docs/requirements/\`. Gere o plano de execução por camadas DDD e o diagrama de dependências em \`docs/SPRINT-PLAN.md\`.

### Passo 1D — Fase [D2]: Implementar e Validar (\`ddd-development\`)
*(Envie em uma sessão limpa após aprovar o modelo de domínio)*
> Leia \`AGENTS.md\`, \`docs/requirements/US-001-*.md\` e \`docs/domain/\`. Aplique a skill \`ddd-development\` para implementar a funcionalidade nas camadas \`domain/\`, \`application/\`, \`interfaces/\` e \`infrastructure/\` respeitando Clean Architecture, Clean Code e a proibição de modelos anêmicos. Escreva os testes unitários do domínio, execute os testes/linter no terminal até obter código de saída \`0\` e atualize \`STATUS.md\` e \`docs/requirements/RELEASE-NOTES.md\`.

---

## 2. Design Visual e Prototipação com OpenPencil (\`docs/design/\`)

### Passo 2A — Gerar Wireframes a partir da User Story (\`openpencil-wireframe-from-us\`)
> Leia \`AGENTS.md\`, \`docs/requirements/US-001-*.md\` e \`docs/domain/UBIQUITOUS-LANGUAGE.md\`. Aplique \`openpencil-wireframe-from-us\` para criar os frames no OpenPencil (salvos em \`docs/design/US-001-*.op\`) cobrindo caminho feliz, estado vazio, loading e erros de validação com os termos oficiais do domínio.

### Passo 2B — Auditar Protótipo contra os Critérios BDD (\`openpencil-bdd-visual-audit\`)
> Leia \`AGENTS.md\` e aplique \`openpencil-bdd-visual-audit\` cruzando \`docs/design/US-001-*.op\` com os cenários Gherkin de \`docs/requirements/US-001-*.md\`. Liste qualquer campo obrigatório, mensagem de erro ou regra de perfil ausente na interface.

### Passo 2C — Sincronizar Design Tokens (\`openpencil-design-tokens\`)
> Leia \`AGENTS.md\` e aplique \`openpencil-design-tokens\` a partir de \`docs/design/design-system.op\`. Extraia cores, tipografia e espaçamentos, atualize os tokens de tema do projeto e gere \`docs/design/DESIGN-TOKENS.md\`.

### Passo 2D — Converter Protótipo Aprovado em Frontend Limpo (\`openpencil-to-frontend\`)
> Leia \`AGENTS.md\`, \`docs/design/US-001-*.op\`, \`docs/design/DESIGN-TOKENS.md\` e \`docs/domain/API-CONTRACTS.md\`. Aplique \`openpencil-to-frontend\` para implementar os componentes de interface conectados aos DTOs do contrato, sem duplicar regras de negócio na UI, e valide o build no terminal.

---

## 3. Projeto Existente Sem Documentação (Engenharia Reversa)

Execute **uma etapa por turno** para o modelo ler os arquivos reais sem estourar o contexto.

### Passo 3A — Etapa 1: Arquitetura Atual e Bounded Contexts
> Leia \`AGENTS.md\` e aplique a skill \`reverse-engineering-rdd-ddd\`. Execute **apenas a Etapa 1**: inspecione a estrutura real de pastas, dependências e pontos de entrada do projeto, mapeie os Bounded Contexts em \`docs/domain/CONTEXT-MAP.md\` e registre a fotografia técnica em \`docs/domain/adr/ADR-001-arquitetura-atual.md\`.

### Passo 3B — Etapa 2: Extração da Linguagem Ubíqua
> Execute **apenas a Etapa 2** da skill \`reverse-engineering-rdd-ddd\`. Leia as entidades, modelos, enums e serviços reais do código e popule \`docs/domain/UBIQUITOUS-LANGUAGE.md\` com os termos vigentes e observações sobre termos técnicos misturados.

### Passo 3C — Etapa 3: Reconstrução das User Stories e BDD para o PO
> Execute **apenas a Etapa 3** da skill \`reverse-engineering-rdd-ddd\`. Agrupe os fluxos existentes do código em User Stories reversas em \`docs/requirements/US-*.md\` com regras de negócio reais e cenários Gherkin, e registre a linha de base em \`docs/requirements/RELEASE-NOTES.md\`.

### Passo 3D — Etapa 4: Auditoria DDD e Diagnóstico no \`STATUS.md\`
> Finalize com a **Etapa 4** da skill \`reverse-engineering-rdd-ddd\`. Audite o código atual contra Clean Architecture e DDD, registrando em \`STATUS.md\` as funcionalidades mapeadas, dívidas técnicas encontradas e próximos passos sugeridos.

---

## 4. Transcrição de Reunião (Criar ou Alterar Histórias de Usuário)

Salve a transcrição bruta em \`docs/meetings/AAAA-MM-DD-tema.md\` e execute este fluxo:

### Passo 4A — Triagem da Transcrição e Atualização das USs (\`meeting-transcript-rdd\`)
> Leia \`AGENTS.md\` e processe a transcrição em \`docs/meetings/[nome-do-arquivo.md]\` usando \`meeting-transcript-rdd\` e \`rdd-requirements\`. Verifique primeiro se a documentação base em \`docs/\` já existe (se não existir, execute \`reverse-engineering-rdd-ddd\` antes). Depois, cruze a transcrição com as \`US-*.md\` existentes, crie novas User Stories ou atualize as afetadas com histórico de revisão e **pare para minha aprovação** listando eventuais pendências de negócio.

### Passo 4B — Propagar Mudanças da Reunião para o Domínio (\`ddd-design-docs\`)
> User Stories da reunião aprovadas. Aplique \`ddd-design-docs\` para atualizar \`UBIQUITOUS-LANGUAGE.md\`, \`CONTEXT-MAP.md\` e os Agregados/Contratos afetados pelas mudanças da reunião. **Pare e aguarde confirmação antes de alterar o código.**

### Passo 4C — Implementar Alterações no Código (\`ddd-development\`)
> Aprovado. Aplique \`ddd-development\` para implementar as alterações definidas nas USs e no domínio, atualize os testes unitários para cobrir os novos cenários Gherkin, valide com build/testes no terminal até saída \`0\` e atualize \`STATUS.md\` e \`RELEASE-NOTES.md\`.

---

## 5. Documentação Escrita por Humanos (Validar e Migrar)

Coloque os documentos antigos ou escritos pela equipe dentro de \`docs/legacy/\`:

### Cenário 5A — Apenas Validar se a Documentação Humana Está Íntegra e Bem Escrita
> Leia \`AGENTS.md\` e execute apenas o **Modo 1 (Auditoria)** da skill \`docs-audit-and-migration\` nos arquivos de \`docs/legacy/\`. Gere o relatório em \`docs/requirements/AUDIT-REPORT.md\` apontando links/referências quebradas, contradições, ambiguidades, vazamento técnico e conflitos com a Linguagem Ubíqua, listando perguntas para o autor sem inventar regras.

### Cenário 5B — Validar e Já Converter para o Padrão RDD + DDD
> Leia \`AGENTS.md\` e aplique a skill \`docs-audit-and-migration\` nos arquivos de \`docs/legacy/\`. Primeiro gere a auditoria em \`docs/requirements/AUDIT-REPORT.md\`; se não houver bloqueios graves, execute o **Modo 2 (Transformação)** separando os requisitos de negócio em \`docs/requirements/US-*.md\` (\`rdd-requirements\`) e os conceitos técnicos/arquiteturais em \`docs/domain/\` (\`ddd-design-docs\`), mantendo rastreabilidade da origem.

---

## 6. Qualidade, Bugs, Testes, Contratos, Refatoração e Segurança

### Varredura Profunda de Bugs Lógicos e Vulnerabilidades (\`bug-and-vulnerability-scanner\`)
> Leia \`AGENTS.md\` e aplique \`bug-and-vulnerability-scanner\` em \`src/\`. Gere o relatório \`docs/requirements/BUG-SECURITY-REPORT.md\` listando bugs lógicos, *edge cases*, *race conditions*, vazamentos de recursos e vulnerabilidades CWE/OWASP por severidade com \`arquivo:linha\`, corrigindo os achados críticos e altos.

### Gerar Testes Automatizados a partir dos Critérios BDD (\`bdd-test-generator\`)
> Leia \`AGENTS.md\` e aplique \`bdd-test-generator\` para a \`docs/requirements/US-001-*.md\`. Garanta que cada cenário Gherkin tenha um teste automatizado correspondente com rastreabilidade, rode a suíte até saída \`0\` e apresente a matriz de cobertura.

### Revisar Diff / PR Antes do Commit (\`pr-architecture-reviewer\`)
> Leia \`AGENTS.md\` e aplique \`pr-architecture-reviewer\` em modo somente leitura. Audite o \`git diff\` atual contra Clean Architecture, DDD, Clean Code e \`UBIQUITOUS-LANGUAGE.md\`, emitindo parecer com \`arquivo:linha\` sem alterar arquivos.

### Refatorar Dívida Técnica com Segurança (\`safe-refactoring-ddd\`)
> Leia \`AGENTS.md\` e aplique \`safe-refactoring-ddd\` no módulo **[caminho do módulo legado]**. Crie primeiro os testes de caracterização cobrindo o comportamento atual, extraia Value Objects, Entities e Repositórios para as camadas DDD passo a passo validando os testes a cada etapa e atualize \`STATUS.md\`.

### Sincronizar Contratos de API (\`api-contract-sync\`)
> Leia \`AGENTS.md\` e aplique \`api-contract-sync\`. Inspecione controllers, rotas e DTOs reais em \`src/\`, atualize \`docs/domain/API-CONTRACTS.md\` com exemplos de payload e erros e destaque qualquer breaking change.

### Auditoria de Segurança OWASP & Configurações (\`security-owasp-audit\`)
> Leia \`AGENTS.md\` e aplique \`security-owasp-audit\` em \`src/\`. Verifique segredos expostos, \`.gitignore\`, validação de entrada nos DTOs, controle de acesso nos Use Cases e vulnerabilidades de injeção, listando achados por severidade com \`arquivo:linha\`.

---

## 7. Retomada Diária e Correção de Bugs

### Retomar Trabalho Após Fechar o Terminal ou Compactar Contexto
> Leia \`AGENTS.md\`, \`STATUS.md\` e \`docs/domain/UBIQUITOUS-LANGUAGE.md\`. Resuma o que já está concluído e validado no disco e execute a próxima etapa pendente.

### Correção de Bug Mantendo o Ciclo RDD + DDD
> Leia \`AGENTS.md\`. Ocorreu o seguinte bug: **[descreva o comportamento incorreto]**. Primeiro atualize ou adicione o cenário de regressão em Gherkin na User Story correspondente em \`docs/requirements/\` (\`rdd-requirements\`), verifique se alguma invariante de domínio precisa ser reforçada (\`ddd-design-docs\`) e só então corrija o código e crie o teste unitário que reproduz e valida a correção (\`ddd-development\`).
`
);

writeUtf8(
  "docs/TUTORIAL-PROMPTS.en.md",
  `# Prompt Guide: Agent SDLC Kit (RDD + DDD + Clean Architecture + OpenPencil)

*[Versão em Português](TUTORIAL-PROMPTS.md)*

This document provides standardized prompts to operate both the **4 Flow Orchestrators** and all **17 atomic skills** in the **RDD (Requirements · Documentation · Development)** pipeline combined with **DDD**, **Clean Architecture**, **Clean Code**, and **OpenPencil**.

> **Golden Rule:** Whenever switching between major phases (e.g., moving from domain modeling to coding) or starting a new User Story, open a **clean session** in the project root to keep the context lean and prevent hallucinations.

---

## 0. Fast Mode — Flow Orchestrators (1 Command per Stage)

### 1. Plan Product, Transcripts, Legacy Docs & Backlog (\`plan-product-backlog\`)
> Read \`AGENTS.md\` and run \`plan-product-backlog\` for: **[describe the feature or point to \`docs/meetings/\` / \`docs/legacy/\`]**.

### 2. Design & Audit Screens in OpenPencil (\`design-ui-openpencil\`)
> Read \`AGENTS.md\` and run \`design-ui-openpencil\` for \`US-001\`.

### 3. Model DDD, Implement & Sync Contracts (\`build-domain-feature\`)
> Read \`AGENTS.md\` and run \`build-domain-feature\` for \`US-001\`.

### 4. Run BDD Tests, Bug/Vulnerability Scan, Architecture Review & Security Audit (\`verify-quality-gate\`)
> Read \`AGENTS.md\` and run \`verify-quality-gate\` for \`US-001\`.

---

## 1. Greenfield Project (Starting from Scratch — Granular Step-by-Step)

### Step 1A — Phase [R]: Specify Requirements & BDD Criteria (\`rdd-requirements\`)
> Read \`AGENTS.md\` and apply the \`rdd-requirements\` skill. I want to build the following feature: **[describe the feature in business language]**. Formalize the User Story, business rules, and BDD (Gherkin) scenarios in \`docs/requirements/\`, extract candidate terms for the Ubiquitous Language, and **stop for my review** before moving forward.

### Step 1B — Phase [D1]: Model Domain, SDD & Contracts (\`ddd-design-docs\`)
> Requirements approved. Now apply the \`ddd-design-docs\` skill based on the newly created User Story. Update \`docs/domain/UBIQUITOUS-LANGUAGE.md\`, \`docs/domain/CONTEXT-MAP.md\`, define the tactical design/Micro-SDD (Aggregates, Entities, Value Objects, Domain Events, Ports/Repositories), and create an ADR if there is a structural decision. **Stop and ask for my confirmation before coding.**

### Step 1C — Break Down Sprint into Technical Tasks (\`sprint-planner-scrum\`) *(Optional for large User Stories)*
> Read \`AGENTS.md\` and apply \`sprint-planner-scrum\` to the approved User Stories in \`docs/requirements/\`. Generate the execution plan by DDD layer and the dependency diagram in \`docs/SPRINT-PLAN.md\`.

### Step 1D — Phase [D2]: Implement & Validate (\`ddd-development\`)
*(Send in a clean session after approving the domain model)*
> Read \`AGENTS.md\`, \`docs/requirements/US-001-*.md\`, and \`docs/domain/\`. Apply the \`ddd-development\` skill to implement the feature across the \`domain/\`, \`application/\`, \`interfaces/\`, and \`infrastructure/\` layers following Clean Architecture, Clean Code, and the ban on anemic models. Write domain unit tests, run tests/linter in the terminal until exit code \`0\`, and update \`STATUS.md\` and \`docs/requirements/RELEASE-NOTES.md\`.

---

## 2. Visual Design & Prototyping with OpenPencil (\`docs/design/\`)

### Step 2A — Generate Wireframes from User Story (\`openpencil-wireframe-from-us\`)
> Read \`AGENTS.md\`, \`docs/requirements/US-001-*.md\`, and \`docs/domain/UBIQUITOUS-LANGUAGE.md\`. Apply \`openpencil-wireframe-from-us\` to create frames in OpenPencil (saved to \`docs/design/US-001-*.op\`) covering the happy path, empty state, loading state, and validation errors using official domain terms.

### Step 2B — Audit Prototype Against BDD Criteria (\`openpencil-bdd-visual-audit\`)
> Read \`AGENTS.md\` and apply \`openpencil-bdd-visual-audit\` cross-checking \`docs/design/US-001-*.op\` against the Gherkin scenarios in \`docs/requirements/US-001-*.md\`. List any required field, error message, or role rule missing from the UI.

### Step 2C — Sync Design Tokens (\`openpencil-design-tokens\`)
> Read \`AGENTS.md\` and apply \`openpencil-design-tokens\` from \`docs/design/design-system.op\`. Extract colors, typography, and spacing, update the project theme tokens, and generate \`docs/design/DESIGN-TOKENS.md\`.

### Step 2D — Convert Approved Prototype to Clean Frontend (\`openpencil-to-frontend\`)
> Read \`AGENTS.md\`, \`docs/design/US-001-*.op\`, \`docs/design/DESIGN-TOKENS.md\`, and \`docs/domain/API-CONTRACTS.md\`. Apply \`openpencil-to-frontend\` to implement UI components wired to contract DTOs without duplicating business rules in the UI, and validate the build in the terminal.

---

## 3. Brownfield Project Without Documentation (Reverse Engineering)

Run **one stage per turn** so the model reads real files without overflowing context.

### Step 3A — Stage 1: Current Architecture & Bounded Contexts
> Read \`AGENTS.md\` and apply the \`reverse-engineering-rdd-ddd\` skill. Execute **Stage 1 only**: inspect the real folder structure, dependencies, and entry points of the project, map the Bounded Contexts in \`docs/domain/CONTEXT-MAP.md\`, and record the technical snapshot in \`docs/domain/adr/ADR-001-arquitetura-atual.md\`.

### Step 3B — Stage 2: Ubiquitous Language Extraction
> Execute **Stage 2 only** of the \`reverse-engineering-rdd-ddd\` skill. Read the real entities, models, enums, and services in the codebase and populate \`docs/domain/UBIQUITOUS-LANGUAGE.md\` with current business terms and notes on mixed technical naming.

### Step 3C — Stage 3: Reconstruct User Stories & BDD for the PO
> Execute **Stage 3 only** of the \`reverse-engineering-rdd-ddd\` skill. Group existing code flows into reverse User Stories in \`docs/requirements/US-*.md\` with real business rules and Gherkin scenarios, and record the baseline in \`docs/requirements/RELEASE-NOTES.md\`.

### Step 3D — Stage 4: DDD Audit & Diagnosis in \`STATUS.md\`
> Finish with **Stage 4** of the \`reverse-engineering-rdd-ddd\` skill. Audit the current codebase against Clean Architecture and DDD, logging mapped features, technical debt, and recommended next steps in \`STATUS.md\`.

---

## 4. Meeting Transcript (Create or Update User Stories)

Save the raw transcript in \`docs/meetings/YYYY-MM-DD-topic.md\` and follow this workflow:

### Step 4A — Transcript Triage & US Updates (\`meeting-transcript-rdd\`)
> Read \`AGENTS.md\` and process the transcript at \`docs/meetings/[file-name.md]\` using \`meeting-transcript-rdd\` and \`rdd-requirements\`. First check if baseline documentation in \`docs/\` exists (if not, run \`reverse-engineering-rdd-ddd\` first). Then cross-reference the transcript against existing \`US-*.md\` files, create new User Stories or update affected ones with a revision history, and **stop for my approval** listing any open business questions.

### Step 4B — Propagate Meeting Changes to the Domain (\`ddd-design-docs\`)
> Meeting User Stories approved. Apply \`ddd-design-docs\` to update \`UBIQUITOUS-LANGUAGE.md\`, \`CONTEXT-MAP.md\`, and the Aggregates/Contracts affected by the meeting decisions. **Stop and wait for confirmation before changing code.**

### Step 4C — Implement Code Changes (\`ddd-development\`)
> Approved. Apply \`ddd-development\` to implement the changes defined in the User Stories and domain model, update unit tests to cover the new Gherkin scenarios, validate with build/tests in the terminal until exit code \`0\`, and update \`STATUS.md\` and \`RELEASE-NOTES.md\`.

---

## 5. Human-Written Documentation (Validate & Migrate)

Place legacy or team-written documents inside \`docs/legacy/\`:

### Scenario 5A — Validate Only (Integrity & Writing Quality Audit)
> Read \`AGENTS.md\` and execute **Mode 1 (Audit) only** of the \`docs-audit-and-migration\` skill on the files in \`docs/legacy/\`. Generate the report at \`docs/requirements/AUDIT-REPORT.md\` highlighting broken links/references, contradictions, ambiguities, technical leakage, and Ubiquitous Language conflicts, listing questions for the author without inventing rules.

### Scenario 5B — Validate & Migrate to RDD + DDD Standard
> Read \`AGENTS.md\` and apply the \`docs-audit-and-migration\` skill to the files in \`docs/legacy/\`. First generate the audit report in \`docs/requirements/AUDIT-REPORT.md\`; if there are no critical blockers, run **Mode 2 (Transformation)** separating business requirements into \`docs/requirements/US-*.md\` (\`rdd-requirements\`) and technical/architectural concepts into \`docs/domain/\` (\`ddd-design-docs\`), preserving source traceability.

---

## 6. Quality, Bugs, Testing, Contracts, Refactoring & Security

### Deep Bug & Vulnerability Scan (\`bug-and-vulnerability-scanner\`)
> Read \`AGENTS.md\` and apply \`bug-and-vulnerability-scanner\` on \`src/\`. Generate \`docs/requirements/BUG-SECURITY-REPORT.md\` listing logical bugs, edge cases, race conditions, resource leaks, and CWE/OWASP vulnerabilities by severity with \`file:line\` references, and fix critical/high findings.

### Generate Automated Tests from BDD Criteria (\`bdd-test-generator\`)
> Read \`AGENTS.md\` and apply \`bdd-test-generator\` for \`docs/requirements/US-001-*.md\`. Ensure every Gherkin scenario has a matching automated test with traceability comments, run the test suite until exit code \`0\`, and output the coverage matrix.

### Review Diff / PR Before Commit (\`pr-architecture-reviewer\`)
> Read \`AGENTS.md\` and apply \`pr-architecture-reviewer\` in read-only mode. Audit the current \`git diff\` against Clean Architecture, DDD, Clean Code, and \`UBIQUITOUS-LANGUAGE.md\`, issuing a review report with \`file:line\` references without modifying any files.

### Safely Refactor Technical Debt (\`safe-refactoring-ddd\`)
> Read \`AGENTS.md\` and apply \`safe-refactoring-ddd\` to module **[legacy module path]**. First write characterization tests covering current behavior, extract Value Objects, Entities, and Repositories into DDD layers step-by-step while running tests at each step, and update \`STATUS.md\`.

### Sync API Contracts (\`api-contract-sync\`)
> Read \`AGENTS.md\` and apply \`api-contract-sync\`. Inspect real controllers, routes, and DTOs in \`src/\`, update \`docs/domain/API-CONTRACTS.md\` with payload and error examples, and highlight any breaking changes.

### OWASP Security & Hardening Audit (\`security-owasp-audit\`)
> Read \`AGENTS.md\` and apply \`security-owasp-audit\` on \`src/\`. Check for exposed secrets, \`.gitignore\`, input validation on DTOs, access control in Use Cases, and injection vulnerabilities, listing findings by severity with \`file:line\` references.

---

## 7. Daily Resumption & Bug Fixes

### Resume Work After Closing Terminal or Context Compaction
> Read \`AGENTS.md\`, \`STATUS.md\`, and \`docs/domain/UBIQUITOUS-LANGUAGE.md\`. Summarize what is already completed and validated on disk and execute the next pending step.

### Bug Fix Following the RDD + DDD Loop
> Read \`AGENTS.md\`. The following bug occurred: **[describe the incorrect behavior]**. First update or add the regression Gherkin scenario in the corresponding User Story under \`docs/requirements/\` (\`rdd-requirements\`), check whether any domain invariant needs strengthening (\`ddd-design-docs\`), and only then fix the code and write a unit test that reproduces and verifies the fix (\`ddd-development\`).
`
);

writeUtf8(
  "STATUS.md",
  `# Status do Projeto

## Concluído e Validado
- Bootstrap completo da estrutura **Agent SDLC Kit** (4 Orquestradores de Fluxo + 17 Skills em \`.pi/skills/\`, \`docs/legacy/\`, \`docs/meetings/\`, \`docs/requirements/\`, \`docs/design/\`, \`docs/domain/\`, \`docs/TUTORIAL-PROMPTS.md\`, \`docs/TUTORIAL-PROMPTS.en.md\`, \`AGENTS.md\`).

## Em Andamento
- Nenhuma User Story ativa.

## Próximos Passos
- Consultar \`docs/TUTORIAL-PROMPTS.md\` (ou \`docs/TUTORIAL-PROMPTS.en.md\`) e executar \`plan-product-backlog\` para iniciar o fluxo.
`
);

console.log("[OK] Agent SDLC Kit (4 Orquestradores + 17 Skills detalhadas, AGENTS.md e guias PT/EN) criado em UTF-8 puro.");