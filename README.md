# Portfólio — Davi Tavares

Portfólio pessoal em HTML, CSS e JavaScript puros (sem build, sem frameworks).
Foco: **Java · Spring Boot · PostgreSQL · React**.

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
- Linguagem visual única, herdada da stack: placas com grade técnica, brilho azul, marcas de corte nos cantos e mono para rótulos.
- Hero ocupa a tela inteira, com diagrama de arquitetura animado (radar, fios com pacotes de dados e blocos interativos).
- Peças criativas: visão explodida 3D do StartLine (interface, API e banco), linha do tempo como `git log --graph` (o hackathon é uma branch que se funde) e formulário com painel `POST /contato` que mostra o JSON ao vivo.
- Objetos 3D em CSS puro: hélice de DNA tech (dupla hélice 3D em que cada degrau liga duas das 14 tecnologias), globo wireframe com marcador em São Paulo e chip "DT" sobre placa de circuito com pulsos de dados.
- Placa de skills (ícones coloridos) e placa de números com contagem, ambas com luz percorrendo a borda; projeto em destaque com grade, cartões em camadas empilhadas, stack com pilha 3D que se monta ao rolar e linha do tempo que se preenche.
- Interações pontuais: foto P&B com "lente" azul, blocos do diagrama, camadas da stack e paleta de comandos (Ctrl/⌘ + K).
- Tudo desliga com "reduzir movimento" ativo no sistema. A largura se adapta de notebooks a monitores de 1920px+.
- Fontes: Geist (texto e títulos) e Geist Mono (dados e etiquetas).
- Cores em variáveis CSS no topo de `styles.css`; a cor de destaque é só `--accent`.

## Como editar

- **Projetos:** em `index.html`, o primeiro é o destaque (`.featured`); os demais são `<article class="pj">`. Imagens em `assets/images/projects/`.
- **Formulário:** as chaves do EmailJS ficam no topo do bloco "Formulário" de `scripts.js`.
- **Currículo:** edite `curriculo.html`; use o botão "Imprimir ou salvar em PDF".

## Publicar

Hospede a pasta em qualquer servidor estático (GitHub Pages, Vercel, Netlify).
