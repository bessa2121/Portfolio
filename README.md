# Portfólio — Davi Tavares

Portfólio pessoal em HTML, CSS e JavaScript puros (sem build, sem frameworks).
Foco: **Java · Spring Boot · MySQL · React**.

## Estrutura

```
├── index.html          # Home, Projetos, Stack, Sobre e Contato
├── curriculo.html      # Currículo em duas colunas (imprime em A4 / salva em PDF)
├── obrigado.html       # Confirmação após enviar o formulário
├── favicon.ico
└── assets/
    ├── css/
    │   ├── styles.css       # Tokens (cores, fontes), layout e componentes
    │   └── curriculo.css    # Só o currículo + estilos de impressão
    ├── js/
    │   ├── scripts.js       # Tema claro/escuro, menu ativo, formulário (EmailJS)
    │   └── curriculo.js     # Botão de imprimir
    └── images/
        ├── perfil.webp (foto P&B), perfil-sq.webp, logo.png
        ├── projects/        # Capturas dos projetos (.webp)
        └── technologies/    # SVGs das tecnologias (não usados no layout atual)
```

## Design

- Tema **escuro por padrão** (grafite), com tema claro opcional pelo botão do cabeçalho.
- Hero ocupa a tela inteira, com diagrama de arquitetura animado (radar, fios com pacotes de dados e blocos interativos), letreiro de tecnologias com ícones, números com contagem e cartões de projeto com brilho que segue o mouse.
- Stack com pilha 3D que se monta ao rolar e camadas que reagem ao hover; linha do tempo que se preenche ao rolar.
- Detalhes: foto P&B com "lente" azul, hora de São Paulo ao vivo, grade de fundo que acende sob o mouse, dourado só para conquistas, paleta de comandos (Ctrl/⌘ + K).
- Tudo desliga com "reduzir movimento" ativo no sistema. A largura se adapta de notebooks a monitores de 1920px+.
- Fontes: Geist (texto e títulos) e Geist Mono (dados e etiquetas).
- Cores em variáveis CSS no topo de `styles.css`; a cor de destaque é só `--accent`.

## Como editar

- **Projetos:** em `index.html`, o primeiro é o destaque (`.featured`); os demais são `<article class="pj">`. Imagens em `assets/images/projects/`.
- **Formulário:** as chaves do EmailJS ficam no topo do bloco "Formulário" de `scripts.js`.
- **Currículo:** edite `curriculo.html`; use o botão "Imprimir ou salvar em PDF".

## Publicar

Hospede a pasta em qualquer servidor estático (GitHub Pages, Vercel, Netlify).
