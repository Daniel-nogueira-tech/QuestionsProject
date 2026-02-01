# 📚 App de Questões para Concurso Público

Este projeto é uma **aplicação web completa para estudo de concursos públicos**, permitindo ao usuário **resolver questões**, **adicionar e remover conteúdos**, criar **resumos personalizados** e utilizar **cards de revisão** para reforço de memória.

O sistema foi pensado para transformar o estudo em um processo **ativo, organizado e mensurável**, indo além de simplesmente responder questões soltas.

---

## 🧠 Ideia Central

Estudar bem não é fazer muitas questões — é **errar, revisar, resumir e repetir no momento certo**.

Este app se baseia nesse ciclo:

* Resolver questões
* Analisar erros e acertos
* Criar resumos objetivos
* Revisar com cards
* Acompanhar evolução ao longo do tempo

Tudo integrado em um único ambiente.

---

## 🖥️ Arquitetura do Projeto

O projeto é dividido em duas partes principais:

### Frontend

* Interface em **React**
* Navegação por páginas (React Router)
* Gráficos de desempenho
* Experiência rápida e responsiva

### Backend

* **API em Node.js + Express**
* Banco de dados **SQLite**
* Persistência local simples e eficiente

Essa separação garante clareza, manutenção fácil e possibilidade de evolução futura.

---

## 🛠️ Tecnologias Utilizadas

### Frontend

* **React 19**
* **Vite**
* **React Router DOM**
* **Axios**
* **Chart.js / react-chartjs-2**
* **Lucide React (ícones)**

### Backend

* **Node.js**
* **Express**
* **SQLite3**
* **Cors**
* **Body-parser**

---

## 📦 Funcionalidades Principais

* 📌 Cadastro e remoção de questões
* ✍️ Criação de resumos por matéria ou tema
* 🗂️ Cards de revisão (flashcards)
* 📊 Gráficos de desempenho (acertos/erros)
* 🔁 Revisão contínua baseada no histórico
* 💾 Armazenamento local via SQLite

---

## 📂 Estrutura do Projeto (simplificada)

```
app-questoes/
├── client/          # Frontend React
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── routes/
│   └── vite.config.js
├── server/          # Backend Node.js
│   ├── index.js
│   └── database.db
└── README.md
```

---

## ▶️ Como Executar o Projeto

### Backend

```
cd server
npm install
node index.js
```

Servidor disponível em:

```
http://localhost:8000
```

### Frontend

```
cd client
npm install
npm run dev
```

Aplicação disponível em:

```
http://localhost:5173
```

---

## 📊 Acompanhamento de Desempenho

O sistema utiliza gráficos para mostrar:

* Evolução de acertos
* Distribuição de erros por matéria
* Progresso ao longo do tempo

Esses dados ajudam o estudante a **direcionar melhor o estudo**, focando onde realmente precisa melhorar.

---

## 🚀 Possíveis Evoluções

* Sistema de login por usuário
* Sincronização em nuvem
* Revisão espaçada automática
* Importação de questões por PDF ou CSV
* Filtros avançados por banca, cargo e assunto
* Versão mobile (PWA)

---

## ⚠️ Aviso

Este projeto tem finalidade **educacional e organizacional**.

Ele não substitui planejamento, constância e disciplina — mas ajuda muito a manter os três.

---

## 📜 Licença

Este projeto está licenciado sob a **ISC License**.

---

## 🧩 Consideração Final

Quem passa em concurso não estuda mais — estuda **melhor**.

Este app foi pensado para transformar o estudo em um sistema consciente, mensurável e sustentável ao longo do tempo.
