# 💼 Vinícius Lima Barbosa – Portfólio Pessoal

Este é o repositório do meu portfólio pessoal, desenvolvido com o objetivo de
apresentar minhas habilidades e experiências de forma interativa e responsiva.

<!-- 👉 [Acesse o site ao vivo](https://vinicius-lima-barbosa.vercel.app) -->

---

## 🚀 Tecnologias Utilizadas

- **React.js** – Criação da interface e controle do estado
- **TypeScript** – Tipagem estática
- **Vite** – Build e servidor de desenvolvimento
- **Tailwind CSS** – Estilização
- **i18next / react-i18next** – Internacionalização (pt-BR / en-US)
- **React Router** – Roteamento
- **EMAILJS/BROWSER** – Envio de e-mails pelo formulário de contato
- **React Hot Toast** – Toasts de sucesso e erro

---

## 📁 Estrutura de Pastas

```
vinicius-portfolio/
├── public/                     # Fontes, ícones e outros arquivos públicos
│   ├── fonts/
│   └── logos/
├── src/
│   ├── assets/                 # Imagens (perfil, logos)
│   ├── components/             # Componentes reutilizáveis
│   │   ├── about-section/
│   │   ├── contact-section/
│   │   ├── experience-section/
│   │   ├── footer/
│   │   ├── hero-section/
│   │   ├── navigation/
│   │   ├── projects-section/
│   │   ├── reveal/
│   │   ├── skills-section/
│   │   └── tagline-section/
│   ├── i18n/                   # Configuração e traduções (pt-BR, en-US)
│   ├── pages/                  # Index e NotFound
│   ├── App.tsx                 # Rotas da aplicação
│   ├── index.css               # CSS principal (Tailwind)
│   └── main.tsx                # Ponto de entrada
├── .env.example
├── CHANGELOG.md
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

## ⚙️ Variáveis de Ambiente

O formulário de contato usa o [EmailJS](https://www.emailjs.com/). Copie o
arquivo de exemplo e preencha com suas credenciais:

```bash
cp .env.example .env
```

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Sem essas variáveis o formulário exibe um toast de erro ao enviar.

---

## 🧪 Como Executar Localmente

Requisitos: Node.js `>=22.12.0` e [pnpm](https://pnpm.io/).

1. Clone este repositório:

   ```bash
   git clone https://github.com/vinicius-lima-barbosa/vinicius-portfolio.git
   ```

2. Acesse o diretório do projeto:

   ```bash
   cd vinicius-portfolio
   ```

3. Instale as dependências:

   ```bash
   pnpm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   pnpm dev
   ```

5. Abra no navegador: `http://localhost:5173`

### Scripts

| Comando             | Descrição                          |
| ------------------- | ---------------------------------- |
| `pnpm dev`          | Servidor de desenvolvimento        |
| `pnpm build`        | Build de produção (`tsc` + `vite`) |
| `pnpm preview`      | Pré-visualiza o build              |
| `pnpm lint`         | Executa o ESLint                   |
| `pnpm lint:fix`     | Corrige problemas do ESLint        |
| `pnpm format`       | Formata com Prettier               |
| `pnpm format:check` | Verifica a formatação              |

---

## 📌 Funcionalidades

- Layout 100% responsivo
- Design moderno com revelação suave ao rolar a página
- Seções: Hero, Sobre, Skills, Experiência e Contato
- Alternância de idioma (pt-BR / en-US)
- Cards interativos com projetos e links externos
- Ícones sociais com acesso direto ao LinkedIn, GitHub e e-mail

---

## 🏷️ Versão e Changelog

O histórico de mudanças está em [CHANGELOG.md](./CHANGELOG.md), seguindo o
formato Keep a Changelog e Versionamento Semântico. As versões são marcadas com
tags `vX.Y.Z`.

---

## 🙋‍♂️ Contato

- **LinkedIn:** [linkedin.com/in/vinicius-lima-barbosa](https://www.linkedin.com/in/vinicius-lima-barbosa)
- **GitHub:** [github.com/vinicius-lima-barbosa](https://github.com/vinicius-lima-barbosa)
- **E-mail:** viniciusbarbosa0202@gmail.com

---

Feito com 💙 por **Vinícius Lima Barbosa** 🚀
