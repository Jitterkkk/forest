# 🌲 Forest

**Forest** é um projeto web inspirado no conceito de uma **imobiliária digital**, com um diferencial claro:  
o aluguel exclusivo de **lugares localizados em florestas e ambientes naturais**.

O projeto foi desenvolvido com foco principal em **Tailwind CSS**, explorando seus conceitos de estilização utilitária para criar uma interface moderna, limpa e responsiva.

---

## 📌 Sobre o Projeto

O Forest simula uma plataforma onde usuários podem explorar espaços como:

- 🌿 Cabanas em meio à floresta  
- 🌲 Casas na árvore  
- 🏕️ Chalés isolados  
- 🧘‍♂️ Espaços para retiro e descanso  

A proposta é unir **tecnologia, design e natureza**, oferecendo uma experiência visual imersiva.

---

## 🎯 Objetivos

- Aplicar na prática conceitos do **Tailwind CSS**
- Criar um layout moderno e responsivo
- Desenvolver uma interface alinhada com sustentabilidade e natureza
- Simular visualmente uma plataforma imobiliária temática

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **Tailwind CSS**
- **JavaScript** (quando necessário)

> O projeto prioriza o uso do Tailwind CSS, evitando CSS customizado sempre que possível.

---

## 🎨 Conceitos do Tailwind Aplicados

- Utility-first design
- Responsividade (`sm`, `md`, `lg`, `xl`)
- Flexbox e Grid
- Tipografia consistente
- Espaçamentos padronizados
- Paleta de cores inspirada na natureza

---

## 📂 Estrutura do Projeto

```text
forest/
├── src/
│   ├── index.html
│   ├── input.css      ← Tailwind + componentes (.btn, .nav-link, .campo...)
│   ├── output.css     ← gerado pelo Tailwind (não vai pro Git)
│   └── script.js      ← animações e interações
├── img/
├── build.js           ← monta a pasta dist/ para o deploy
├── tailwind.config.js
└── vercel.json
```

---

## 🚀 Como Rodar

```bash
npm install
npm run dev     # gera o src/output.css enquanto você edita
```

Depois é só abrir o `src/index.html` no navegador.

Para gerar a versão de produção em `dist/` (é o que a Vercel roda):

```bash
npm run build
```
