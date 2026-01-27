# David Araujo — Portfólio

Site de portfólio pessoal minimalista, responsivo e com suporte a tema claro/escuro. Desenvolvido com React, TypeScript e Tailwind CSS.

## ✨ Funcionalidades

- **Sobre** — Apresentação, foto, localização e tecnologias
- **Experiência** — Histórico profissional em cards
- **Projetos** — Listagem de projetos com links e stacks
- **Tema claro/escuro** — Alternância com persistência em `localStorage`
- **Layout responsivo** — Adaptado para mobile e desktop
- **Header fixo** — Navegação sempre visível com blur

## 🛠 Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Iconify](https://iconify.design/) — ícones (Solar, Devicon)

## 📁 Estrutura do Projeto

```
src/
├── app.tsx              # Layout principal e seções
├── main.tsx             # Entrada da aplicação + ThemeProvider
├── index.css            # Estilos globais + Tailwind
├── components/          # Componentes reutilizáveis
│   ├── header.tsx       # Nav fixo + toggle de tema
│   ├── footer.tsx
│   ├── job-card.tsx     # Card de experiência
│   ├── project-card.tsx # Card de projeto
│   └── social-links.tsx
├── sections/
│   ├── about.tsx
│   ├── experience.tsx
│   └── projects.tsx
├── context/
│   └── theme.tsx        # Contexto de tema (dark/light)
└── data/
    ├── experiense.ts    # Dados das experiências
    └── projects.ts      # Dados dos projetos
```

## 🚀 Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (recomendado LTS)
- [pnpm](https://pnpm.io/) (ou npm/yarn)

### Instalação

```bash
pnpm install
```

### Desenvolvimento

```bash
pnpm dev
```

Abre o app em `http://localhost:5173` (ou na URL exibida no terminal).

### Build

```bash
pnpm build
```

Saída em `dist/`.

### Preview do build

```bash
pnpm preview
```

## 📝 Personalização

### Experiências

Edite `src/data/experiense.ts`:

```ts
export const experiences = [
  {
    title: "Cargo",
    company: "Empresa",
    startDate: "Mês Ano",
    endDate: "Mês Ano" | "Atualmente",
    description: "Descrição da atuação.",
  },
];
```

### Projetos

Edite `src/data/projects.ts`:

```ts
export const projects = [
  {
    title: "Nome do projeto",
    link: "https://...",
    description: "Breve descrição.",
    language: ["react", "typescript", "tailwindcss"], // ícones Devicon
  },
];
```

### Tema padrão

Em `src/context/theme.tsx`, altere o retorno de `getInitialTheme()` para `"light"` ou `"dark"` conforme desejado.

## 📄 Licença

Projeto privado. © David Araujo.
