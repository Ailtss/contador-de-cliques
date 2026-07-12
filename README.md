# 🖱️ Contador de Cliques

## 📌 Resumo do Projeto
Este projeto consiste no desenvolvimento de uma aplicação **React** que implementa
um contador de cliques interativo. A cada clique no botão, o valor exibido na tela
é incrementado em uma unidade.
O projeto foi desenvolvido como parte do curso **DEVstart - SENAI**,
utilizando React com hooks e estilização em CSS puro.

---

## 📖 Introdução
Este exercício tem como objetivo praticar os conceitos fundamentais do React:
**componentes funcionais**, **estado (state)** e **eventos**. O contador de cliques
é um exemplo clássico para entender como o React gerencia mudanças de estado e
atualiza a interface automaticamente, sem manipulação direta do DOM.

---

## ⚙️ Especificações do Projeto

### 🗂️ Estrutura de Arquivos
```
contador-de-cliques/
│
├── public/             → Arquivos públicos e HTML base
├── src/
│   ├── App.js          → Componente raiz da aplicação
│   ├── App.css         → Estilização global e centralização
│   ├── Contador.js      → Componente do contador
│   ├── Contador.css     → Estilização do contador
│   └── index.js         → Ponto de entrada da aplicação
├── package.json         → Dependências e scripts do projeto
└── README.md             → Documentação do projeto
```

---

### 🧩 Componente Principal
| Componente | Responsabilidade |
|---|---|
| `Contador` | Exibe o valor atual do contador e o botão de incremento |

---

## 📏 Requisitos Atendidos

### 🔢 1. Estado do Contador
- Uso do hook `useState` para armazenar o valor de `count`
- Estado inicial definido como `0`

### 🖱️ 2. Incremento por Clique
- Função `incrementarContador` que atualiza o estado a cada clique
- Evento `onClick` conectado ao botão

### 🎨 3. Estilo e Interatividade
- Layout centralizado vertical e horizontalmente na tela
- Card com sombra e cantos arredondados
- Fundo em gradiente moderno
- Efeito `:hover` e `:active` no botão com transições suaves

---

## ▶️ Como Executar o Projeto

1. Clone o repositório:
```
git clone https://github.com/Ailtss/contador-de-cliques.git
```

2. Acesse a pasta do projeto:
```
cd contador-de-cliques
```

3. Instale as dependências:
```
npm install
```

4. Inicie a aplicação:
```
npm start
```

5. Acesse no navegador:
```
http://localhost:3000
```

---

## 🚀 Tecnologias Utilizadas
- React 18 (Create React App)
- JavaScript (ES6+)
- CSS3 (flexbox, transições, gradientes)
- Hooks (`useState`)

---

## 👨‍💻 Autor - Ailton Gabriel
Projeto desenvolvido como parte do curso **DEVstart - SENAI**.

---

## 📌 Observação
Este projeto demonstra conhecimentos em:
- Componentização em React
- Gerenciamento de estado com hooks (`useState`)
- Manipulação de eventos (`onClick`)
- Estilização moderna com CSS3
- Boas práticas de organização de arquivos em projetos React
