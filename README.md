<p align="center">
  <img src="client/public/logo.jpg" alt="Logo da NOC Odontologia" width="150">
</p>

<h1 align="center">NOC Odontologia</h1>

<p align="center">
  <strong>Site institucional de uma clínica odontológica em Águas Claras, Brasília - DF.</strong><br>
  Tratamentos, blog e agendamento de avaliação pelo WhatsApp.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
</p>

<p align="center">
  <a href="#-prévia">Prévia</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-páginas">Páginas</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-como-usar">Como usar</a> •
  <a href="#-estrutura">Estrutura</a> •
  <a href="#%E2%80%8D-autor">Autor</a>
</p>

---

## 📸 Prévia

**Página inicial**

![Página inicial do site](docs/inicio.png)

**Página de tratamento**

![Página do tratamento Implantes Dentários](docs/tratamentos.png)

**Blog**

![Lista de artigos do blog](docs/blog.png)

---

## ✨ Funcionalidades

| Recurso | O que faz |
|---|---|
| 🦷 **Tratamentos** | 20 tratamentos em 4 categorias, cada um com benefícios, como funciona e cuidados |
| 📝 **Blog** | 6 artigos com página própria e botões para compartilhar nas redes sociais |
| 💬 **WhatsApp** | Botão flutuante em todas as páginas e chamadas com a mensagem já escrita |
| 📞 **Ligação direta** | Botão que abre a ligação para a clínica no celular |
| 🎯 **Página de campanha** | Versão mais curta da página inicial, para usar em anúncios |
| ❓ **Dúvidas frequentes e mapa** | Respostas rápidas e localização da clínica |
| 🔎 **SEO local** | Metadados, Open Graph e dados estruturados `Dentist` (Schema.org) |
| 📱 **Responsivo** | Layout adaptado para celular, tablet e computador |

---

## 🧭 Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Página inicial |
| `/tratamentos` | Lista de tratamentos |
| `/tratamentos/:slug` | Categoria ou tratamento |
| `/blog` | Lista de artigos |
| `/blog/:slug` | Artigo completo |
| `/lp-avaliacao` | Página de campanha |

---

## 🛠 Tecnologias

- **Interface:** React 19, TypeScript, Tailwind CSS 4 e componentes Radix UI (shadcn/ui)
- **Navegação:** Wouter
- **Build:** Vite 7 e esbuild
- **Servidor (opcional):** Express, para servir os arquivos do build
- **Hospedagem:** configuração pronta para a Vercel (`vercel.json`)

---

## 🚀 Como usar

### Pré-requisitos

- [Node.js](https://nodejs.org) 20.19 ou superior
- [pnpm](https://pnpm.io) 10

### Rodar no computador

```bash
git clone https://github.com/Salasfernando/noc-odontologia.git
cd noc-odontologia
pnpm install
pnpm dev
```

Abra **http://localhost:3000** no navegador.

### Comandos

| Comando | Para que serve |
|---|---|
| `pnpm dev` | Inicia o ambiente de desenvolvimento |
| `pnpm build:client` | Gera o site em `dist/public` |
| `pnpm build` | Gera o site e o servidor Express |
| `pnpm preview` | Abre o site gerado para conferência |
| `pnpm check` | Verifica os tipos do TypeScript |
| `pnpm format` | Formata o código com o Prettier |

### Onde editar o conteúdo

- **Tratamentos:** `client/src/data/treatments.ts`
- **Artigos do blog:** `client/src/data/blog.ts`

---

## 📁 Estrutura

```text
noc-odontologia/
├── client/
│   ├── index.html          # Metadados e dados estruturados
│   ├── public/             # Logos
│   └── src/
│       ├── components/     # Seções do site
│       ├── data/           # Tratamentos e artigos
│       ├── pages/          # Páginas
│       └── App.tsx         # Rotas
├── server/                 # Servidor Express
├── shared/                 # Constantes compartilhadas
├── docs/                   # Imagens deste README
└── vercel.json             # Configuração da Vercel
```

---

## 👨‍💻 Autor

**Fernando Salas Ferreira**
*Desenvolvedor Full-Stack e fundador da Salas Tech*

- 🌐 Site: [salastech.com.br](https://www.salastech.com.br)
- 💼 LinkedIn: [salas-fernando](https://www.linkedin.com/in/salas-fernando/)
- 🐙 GitHub: [@Salasfernando](https://github.com/Salasfernando)

---

## 📄 Licença

Licença **MIT**, conforme o `package.json`. O nome, a logo e os textos pertencem à NOC Odontologia.

---

<p align="center">Desenvolvido com 💻 e ☕ por <strong>Salas Tech</strong>.</p>
