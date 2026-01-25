# Paleta de cores do projeto

Este projeto usa **Tailwind CSS** (v4). Abaixo estão todas as cores utilizadas nos temas **dark** e **light**, com os nomes das classes Tailwind e os valores em hexadecimal.

---

## Tema Dark

### Cores Tailwind — Zinc (paleta principal)

| Classe Tailwind | Uso no projeto | Hex |
|-----------------|----------------|-----|
| `zinc-950` | Fundo da página, header, footer, bullets da timeline, avatar, seleção | `#09090b` |
| `zinc-900` | Bordas, fundos de cards, scrollbar track, tags, ícone de pasta | `#18181b` |
| `zinc-800` | Bordas, fundos (hover), tooltips, divisor, scrollbar thumb | `#27272a` |
| `zinc-700` | Bordas (hover), gradiente do avatar, scrollbar thumb hover | `#3f3f46` |
| `zinc-600` | Borda do avatar (hover), ícone da seta (hover) | `#52525b` |
| `zinc-500` | Texto secundário, labels, localização, tags | `#71717a` |
| `zinc-400` | Texto base, ícones, descrições | `#a1a1aa` |
| `zinc-300` | Links (hover), tags, ícone da seta (hover) | `#d4d4d8` |
| `zinc-200` | Tooltips, títulos de cards | `#e4e4e7` |
| `zinc-100` | Títulos, links, ícones (hover), texto selecionado | `#f4f4f5` |

### Vermelho (ambos os temas)

| Classe Tailwind | Uso no projeto | Hex |
|-----------------|----------------|-----|
| `red-500/80` | Indicador “online” no avatar (80% opacidade) | `#ef4444` (80%) |

### Scrollbar (CSS puro) — Dark

| Cor | Hex | Equivalente Tailwind |
|-----|-----|----------------------|
| Track (trilha) | `#09090b` | `zinc-950` |
| Thumb (alça) | `#27272a` | `zinc-800` |
| Thumb hover | `#3f3f46` | `zinc-700` |

### Variantes com opacidade — Dark

| Classe | Descrição |
|--------|-----------|
| `zinc-950/70` | Header: fundo com 70% de opacidade |
| `zinc-950/50` | Sombra dos social links |
| `zinc-900/80` | Fundo dos social links |
| `zinc-900/50` | Bordas (header/footer), fundo das tags |
| `zinc-900/40` | Project card hover |
| `zinc-900/20` | Fundo dos project cards |

### Gradientes — Dark

| Classe | Uso |
|--------|-----|
| `from-zinc-700 to-zinc-900` | Gradiente de fundo do placeholder do avatar |

### Resumo por arquivo — Dark

- **`index.html`**: `bg-zinc-950`, `text-zinc-400`, `selection:bg-zinc-800`, `selection:text-zinc-100`
- **`index.css`**: `#09090b`, `#27272a`, `#3f3f46` (scrollbar)
- **`header.tsx`**: `zinc-950`, `zinc-900`, `zinc-100`, `zinc-300`
- **`footer.tsx`**: `zinc-900`, `zinc-600`, `zinc-100`, `zinc-300`
- **`social-links.tsx`**: `zinc-800`, `zinc-900`, `zinc-950`, `zinc-400`, `zinc-100`, `zinc-200`
- **`job-card.tsx`**: `zinc-950`, `zinc-700`, `zinc-500`, `zinc-100`, `zinc-400`
- **`project-card.tsx`**: `zinc-800`, `zinc-900`, `zinc-300`, `zinc-600`, `zinc-200`, `zinc-500`
- **`about.tsx`**: `zinc-800`, `zinc-700`, `zinc-900`, `zinc-500`, `zinc-100`, `zinc-400`, `zinc-300`, `red-500/80`
- **`experience.tsx`**: `zinc-100`, `zinc-900`
- **`projects.tsx`**: `zinc-100`

---

## Tema Light

### Cores Tailwind — Zinc (paleta principal)

| Classe Tailwind | Uso no projeto (light) | Hex | Substitui (dark) |
|-----------------|------------------------|-----|------------------|
| `zinc-50` | Fundo da página, header, footer, bullets da timeline, avatar, seleção | `#fafafa` | `zinc-950` |
| `zinc-100` | Bordas, fundos de cards, scrollbar track, tags, ícone de pasta | `#f4f4f5` | `zinc-900` |
| `zinc-200` | Bordas, fundos (hover), tooltips, divisor, scrollbar thumb | `#e4e4e7` | `zinc-800` |
| `zinc-300` | Bordas (hover), gradiente do avatar, scrollbar thumb hover | `#d4d4d8` | `zinc-700` |
| `zinc-400` | Borda do avatar (hover), ícone da seta (hover) | `#a1a1aa` | `zinc-600` |
| `zinc-500` | Texto secundário, labels, localização, tags | `#71717a` | `zinc-500` |
| `zinc-600` | Texto base, ícones, descrições | `#52525b` | `zinc-400` |
| `zinc-700` | Links (hover), tags, ícone da seta (hover) | `#3f3f46` | `zinc-300` |
| `zinc-800` | Tooltips, títulos de cards | `#27272a` | `zinc-200` |
| `zinc-900` | Títulos, links, ícones (hover), texto selecionado | `#18181b` | `zinc-100` |

### Scrollbar (CSS puro) — Light

| Cor | Hex | Equivalente Tailwind | Substitui (dark) |
|-----|-----|----------------------|------------------|
| Track (trilha) | `#fafafa` | `zinc-50` | `#09090b` |
| Thumb (alça) | `#e4e4e7` | `zinc-200` | `#27272a` |
| Thumb hover | `#d4d4d8` | `zinc-300` | `#3f3f46` |

### Variantes com opacidade — Light

| Classe (light) | Descrição | Substitui (dark) |
|----------------|-----------|------------------|
| `zinc-50/90` | Header: fundo com 90% de opacidade | `zinc-950/70` |
| `zinc-400/20` | Sombra dos social links | `zinc-950/50` |
| `zinc-100/90` | Fundo dos social links | `zinc-900/80` |
| `zinc-200/60` | Bordas (header/footer), fundo das tags | `zinc-900/50` |
| `zinc-200/50` | Project card hover | `zinc-900/40` |
| `zinc-200/30` | Fundo dos project cards | `zinc-900/20` |

### Gradientes — Light

| Classe (light) | Uso | Substitui (dark) |
|----------------|-----|------------------|
| `from-zinc-300 to-zinc-100` | Gradiente de fundo do placeholder do avatar | `from-zinc-700 to-zinc-900` |

### Resumo por arquivo — Light

| Arquivo | Classes dark → light |
|---------|----------------------|
| **`index.html`** | `bg-zinc-950` → `bg-zinc-50`, `text-zinc-400` → `text-zinc-600`, `selection:bg-zinc-800` → `selection:bg-zinc-300`, `selection:text-zinc-100` → `selection:text-zinc-900` |
| **`index.css`** | `#09090b` → `#fafafa`, `#27272a` → `#e4e4e7`, `#3f3f46` → `#d4d4d8` |
| **`header.tsx`** | `zinc-950` → `zinc-50`, `zinc-900` → `zinc-100`, `zinc-100` → `zinc-900`, `zinc-300` → `zinc-700` |
| **`footer.tsx`** | `zinc-900` → `zinc-100`, `zinc-600` → `zinc-500`, `zinc-100` → `zinc-900`, `zinc-300` → `zinc-700` |
| **`social-links.tsx`** | `zinc-800` → `zinc-200`, `zinc-900` → `zinc-100`, `zinc-950` → `zinc-50`, `zinc-400` → `zinc-600`, `zinc-100` → `zinc-900`, `zinc-200` → `zinc-800` |
| **`job-card.tsx`** | `zinc-950` → `zinc-50`, `zinc-700` → `zinc-300`, `zinc-500` → `zinc-500`, `zinc-100` → `zinc-900`, `zinc-400` → `zinc-600` |
| **`project-card.tsx`** | `zinc-800` → `zinc-200`, `zinc-900` → `zinc-100`, `zinc-300` → `zinc-700`, `zinc-600` → `zinc-400`, `zinc-200` → `zinc-800`, `zinc-500` → `zinc-500` |
| **`about.tsx`** | `zinc-800` → `zinc-200`, `zinc-700` → `zinc-300`, `zinc-900` → `zinc-100`, `zinc-500` → `zinc-500`, `zinc-100` → `zinc-900`, `zinc-400` → `zinc-600`, `zinc-300` → `zinc-700`, `red-500/80` → *(igual)* |
| **`experience.tsx`** | `zinc-100` → `zinc-900`, `zinc-900` → `zinc-100` |
| **`projects.tsx`** | `zinc-100` → `zinc-900` |

---

## Mapeamento rápido (dark → light)

| Dark | Light |
|------|-------|
| `zinc-950` | `zinc-50` |
| `zinc-900` | `zinc-100` |
| `zinc-800` | `zinc-200` |
| `zinc-700` | `zinc-300` |
| `zinc-600` | `zinc-400` |
| `zinc-500` | `zinc-500` |
| `zinc-400` | `zinc-600` |
| `zinc-300` | `zinc-700` |
| `zinc-200` | `zinc-800` |
| `zinc-100` | `zinc-900` |
