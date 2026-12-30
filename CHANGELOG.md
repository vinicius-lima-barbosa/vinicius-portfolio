# Changelog

Todas as mudanças notáveis deste projeto são documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e o projeto segue o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Unreleased]

## [2.4.0] - 2026-12-30

### Alterado

- O conteúdo passa a ter tom de currículo: títulos de seção factuais, hero com
  nome, cargo e resumo de trajetória, descrições de experiência e projetos com
  stack e escopo reais. Foram removidas as frases de efeito, a numeração
  decorativa das seções e a assinatura do rodapé.
- Ordem das seções mudou para Experiência → Projetos → Formação → Tecnologias →
  Contato, com a navegação acompanhando.
- Metadados de `index.html` (título, descrição e Open Graph) atualizados.

## [2.3.0] - 2026-12-30

### Adicionado

- Movimentos sutis em CSS puro: entrada em cascata no hero, reveal por bloco
  com atraso escalonado nas seções, blur-up nas imagens (`FadeImage`) e
  microinterações de hover em cards, tags e setas.
- A navegação ganha fundo e sombra ao rolar e um indicador deslizante da seção
  ativa.

### Alterado

- O `Reveal` passa a animar 16px (antes 32px) em 700ms, com `rootMargin` para
  disparar um pouco antes e comportamento inalterado com
  `prefers-reduced-motion`.

### Removido

- Seção de tagline (`TaglineSection`).

## [2.2.0] - 2026-12-30

### Alterado

- A seção de projetos passa a apresentar os projetos pessoais **Reclama Patos**
  e **Sertão Atende**, com as logos dos projetos, links para os sites publicados
  e textos revisados em pt-BR e en-US. Os antigos cards de trabalhos
  profissionais foram removidos.

## [2.1.0] - 2026-12-30

### Adicionado

- `.env.example` com as variáveis do EmailJS (`VITE_EMAILJS_SERVICE_ID`,
  `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`).
- Tipagem de `import.meta.env` em `src/vite-env.d.ts`.
- `lint-staged` como dependência de desenvolvimento, exigida pelo hook
  `.husky/pre-commit`.
- Campos `version`, `packageManager` e `engines` no `package.json`.
- Este `CHANGELOG.md`.

### Alterado

- Atualização de dependências: React 19.3, Vite 6.4, TypeScript 5.9,
  `@vitejs/plugin-react` 5, `eslint-plugin-react-hooks` 7,
  `eslint-plugin-react-refresh` 0.5, `globals` 17, `@eslint/js` 10,
  `lucide-react` 1, `prettier` 3.10, Tailwind 4.3, `react-router-dom` 7.18,
  `react-hot-toast` 2.6.
- Script `lint:fix` simplificado para `eslint . --fix`.
- README atualizado para pnpm, `.env.example` e estrutura real do projeto.

### Corrigido

- `pnpm-workspace.yaml` com conteúdo inválido, que impedia a instalação
  (`ERR_PNPM_IGNORED_BUILDS`).

### Segurança

- `.gitignore` agora ignora `.env` e `.env.*` (exceto `.env.example`), evitando
  o vazamento de credenciais do EmailJS.

## [2.0.1] - 2026-12-30

### Alterado

- Migração do gerenciador de pacotes para pnpm (`pnpm-lock.yaml`,
  `pnpm-workspace.yaml`), removendo `package-lock.json`.
- ESLint atualizado para a versão 10.

## [2.0.0] - 2026-10-19

### Adicionado

- Novo layout e melhorias de UI/UX.
- Novas informações sobre experiências profissionais.

### Alterado

- Correção do link do LinkedIn.

### Removido

- Animações consideradas cansativas.

## [1.3.0] - 2025-09-06

### Adicionado

- Internacionalização (pt-BR e en-US) com `i18next` e
  `i18next-browser-languagedetector`.
- Hooks e seletor de idioma.

### Corrigido

- Nome do canal na seção de contato.

## [1.2.0] - 2025-08-19

### Adicionado

- Seção de experiência profissional.
- Imagens dos projetos.

## [1.1.0] - 2025-06-23

### Adicionado

- `vercel.json` com rewrites para SPA.

### Alterado

- Ajustes de layout e de estilos.
- Remoção do `href` do canal de e-mail na seção de contato.

## [1.0.0] - 2025-06-06

### Adicionado

- Primeira versão completa do portfólio.
- Seções Hero, Sobre, Skills, Contato e Footer.
- Envio de e-mail pelo formulário de contato com `@emailjs/browser`.
- Notificações com `react-hot-toast`.
- Navegação com links e ícones sociais.
- Documentação inicial no README.

### Alterado

- Ajustes de justificação de texto e de layout da navegação.

## [0.1.0] - 2025-05-31

### Adicionado

- Configuração inicial do projeto com Vite, React, TypeScript e Tailwind CSS.
- ESLint, Prettier e EditorConfig.
- Página `NotFound` e roteamento básico.

[Unreleased]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v2.4.0...HEAD
[2.4.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v1.3.0...v2.0.0
[1.3.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/compare/v0.1.0...v1.0.0
[0.1.0]: https://github.com/vinicius-lima-barbosa/vinicius-portfolio/releases/tag/v0.1.0
