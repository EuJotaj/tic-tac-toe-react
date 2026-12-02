# Jogo da Velha (Tic-Tac-Toe) com React

Jogo da velha para dois jogadores feito com React. O jogador **X** começa, os jogadores se alternam a cada jogada válida, e o jogo reconhece vitória (linhas, colunas e diagonais) e empate. O botão **Novo Jogo** reinicia a partida.

Atividade da disciplina **Frontend Frameworks** (AV2 — Revisão 1).

## Tecnologias utilizadas

- React
- JavaScript (ES6+)
- JSX
- CSS
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (inclui o npm)
- Git

## Como executar

```bash
git clone https://github.com/EuJotaj/tic-tac-toe-react.git
cd tic-tac-toe-react
npm install
npm run dev
```

Depois, abra no navegador o endereço exibido no terminal (por padrão, `http://localhost:5173`).

## Estrutura

```
src/
├── components/
│   ├── Board/      # tabuleiro: estado da partida e regras
│   └── Square/     # uma casa: recebe valor e função de clique por props
├── App.jsx
├── App.css
└── main.jsx
```

## Captura de tela

![Jogo da velha em funcionamento](./screenshot.png)

## Estudante

Janildo Caluête de Farias Júnior
