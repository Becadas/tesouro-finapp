# 📱 Tesouro · Como colocar o app no seu celular

> Tutorial 100% passo a passo, sem terminal, sem instalar nada no computador.
> No final você vai ter o app rodando no seu celular como um aplicativo de verdade.

**Tempo total:** uns 15 minutos.
**Custo:** zero, totalmente grátis.
**Pré-requisitos:** só um e-mail e um computador com internet.

---

## 🗺️ Visão geral do que vamos fazer

Pra colocar o app no seu celular, a gente precisa publicar ele na internet primeiro. Vamos usar dois sites gratuitos:

1. **GitHub** → onde os arquivos do app vão ficar guardados
2. **Vercel** → quem vai pegar esses arquivos e transformar num site no ar

No final, você vai abrir o site no seu celular e adicionar como app na tela inicial. Pronto, vira um app real.

---

## ⚙️ PARTE 1 — Subir o código pro GitHub

### Passo 1.1 — Criar conta no GitHub

1. Vai em **https://github.com/signup**
2. Coloca seu e-mail, escolhe uma senha e um nome de usuário (vai aparecer na URL do app, escolhe algo simples tipo `joaosilva`)
3. Confirma o e-mail (eles vão mandar um código)

> **Dica:** se já tem conta, só faz login normal.

### Passo 1.2 — Criar um repositório novo

Repositório (ou "repo") é só uma pasta na nuvem onde os arquivos do app ficam.

1. Estando logado, clica no **`+`** no canto superior direito → **"New repository"**
2. Em **Repository name**, escreve: `tesouro-finapp` (ou qualquer outro nome que quiser, sem espaços nem acentos)
3. Em **Description** (opcional): "Meu app de finanças"
4. Deixa marcado **"Public"** (precisa ser público pra o Vercel grátis funcionar)
5. **NÃO marca** nenhuma das opções de "Add a README", "Add .gitignore" nem "Choose a license" — vamos subir nossos arquivos
6. Clica no botão verde **"Create repository"**

### Passo 1.3 — Subir os arquivos

Você vai ver uma página com várias instruções técnicas. **Ignora tudo isso.** No topo dessa página tem um link em azul que diz:

> **"uploading an existing file"**

1. **Clica nesse link** (fica no meio da frase "Get started by creating a new file or uploading an existing file")
2. Vai abrir uma tela com uma área grande tracejada escrita "Drag files here to add them to your repository"
3. **Abre o arquivo `.zip` que veio junto com este tutorial** e descompacta no seu computador (clique direito → "Extrair tudo" no Windows, ou clique duplo no Mac)
4. **Seleciona TODOS os arquivos e pastas de dentro da pasta extraída** (incluindo o `package.json`, a pasta `src/`, a pasta `public/`, todos eles) e arrasta pra dentro da área tracejada
5. Espera os arquivos terminarem de subir (aparece uma barrinha de progresso)
6. Lá embaixo, em **"Commit changes"**, deixa o texto padrão e clica no botão verde **"Commit changes"**

✅ **Pronto, seu código tá no GitHub.** Você deve ver agora uma listagem com `package.json`, `vite.config.js`, pasta `src`, pasta `public`, etc.

> ⚠️ **NÃO arrasta a pasta inteira `tesouro-finapp/`**. Você precisa entrar na pasta primeiro e arrastar o **conteúdo** dela. Se você arrastar a pasta, vai dar errado.

---

## 🚀 PARTE 2 — Publicar no ar com Vercel

### Passo 2.1 — Criar conta no Vercel

1. Vai em **https://vercel.com/signup**
2. Clica em **"Continue with GitHub"** (importante usar o GitHub, faz tudo conectar automático)
3. Autoriza o Vercel a acessar sua conta
4. Quando perguntar o tipo de conta, escolhe **"Hobby"** (que é o plano grátis)
5. Coloca seu nome e clica em **"Continue"**

### Passo 2.2 — Importar o projeto

1. Você vai cair numa tela escrita **"Let's build something new"** ou parecido
2. Clica em **"Import Project"** (ou se aparecer **"Add New..."** no canto, clica nele e escolhe "Project")
3. Vai aparecer uma lista dos seus repositórios do GitHub. Procura **`tesouro-finapp`** e clica em **"Import"** do lado dele

> **Não tá aparecendo seu repositório?** Clica em **"Adjust GitHub App Permissions"** e dá permissão pro Vercel ver seus repos. Depois volta.

### Passo 2.3 — Fazer o deploy

Agora vem a parte mágica:

1. Numa tela chamada **"Configure Project"**, **NÃO mexe em nada**. O Vercel já detecta sozinho que é um projeto Vite/React e configura tudo
2. Só desce até embaixo e clica no botão preto **"Deploy"**
3. Espera de 1 a 3 minutos enquanto aparecem várias linhas no console (é o app sendo construído)
4. Quando terminar, vai aparecer uma tela com confetes 🎉 e uma prévia do seu app

### Passo 2.4 — Pegar o link

1. Na tela de "Congratulations" (Parabéns), clica em **"Continue to Dashboard"**
2. No painel, em cima da imagem do seu app, tem o **link em azul** parecido com:
   `tesouro-finapp-xxx.vercel.app`
3. **Copia esse link.** É o endereço do seu app no ar.

✅ **Seu app tá publicado!** Pode abrir esse link em qualquer navegador, em qualquer lugar do mundo, que vai funcionar.

---

## 📲 PARTE 3 — Instalar como app no celular

### No iPhone (Safari)

1. Abre o **Safari** (precisa ser o Safari, não funciona no Chrome do iPhone)
2. Cola o link do Vercel e abre
3. Toca no botão de **compartilhar** (quadrado com seta pra cima, embaixo ou no topo)
4. Rola pra baixo até achar **"Adicionar à Tela de Início"** ou **"Add to Home Screen"**
5. Toca, confirma o nome (Tesouro) e toca em **"Adicionar"**

✅ **O app aparece na sua tela inicial igual qualquer outro.** Toca pra abrir — vai abrir em tela cheia, sem barra de navegador.

### No Android (Chrome)

1. Abre o **Chrome**
2. Cola o link do Vercel e abre
3. Toca nos **três pontinhos** no canto superior direito
4. Toca em **"Instalar app"** ou **"Adicionar à tela inicial"**
5. Confirma

✅ **Pronto, virou app.**

---

## 🔄 Como atualizar o app depois

Se um dia você (ou eu, te ajudando) quiser mudar alguma coisa no app:

1. No GitHub, abre o arquivo que quer mudar e clica no lápis ✏️
2. Faz a alteração e clica em **"Commit changes"**
3. O Vercel detecta sozinho e atualiza o site em uns 2 minutos
4. Da próxima vez que você abrir o app no celular, já tá atualizado

---

## 🆘 Se algo der errado

### "Build failed" no Vercel
Provavelmente faltou um arquivo no upload. Volta no GitHub, confere se tem o `package.json` lá. Se não tem, sobe ele.

### O app abre mas tá tudo branco
Aperta F12 no navegador (ou inspeciona no celular), vai na aba "Console", e me manda o que aparecer em vermelho. Posso te ajudar a diagnosticar.

### Não consigo arrastar a pasta no GitHub
Tenta arrastar os arquivos um por um, ou use o botão **"choose your files"** que aparece na mesma tela.

### Esqueci de descompactar o zip
Acontece! O GitHub não aceita o .zip direto, precisa estar descompactado. Faz isso e tenta de novo.

---

## 📦 O que tem dentro deste pacote

```
tesouro-finapp/
├── package.json          ← lista das peças que o app precisa
├── vite.config.js        ← config do construtor + PWA
├── tailwind.config.js    ← config dos estilos
├── postcss.config.js     ← processador de CSS
├── index.html            ← página principal
├── .gitignore            ← arquivos a ignorar
├── README.md             ← este tutorial
├── public/               ← ícones e assets
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   ├── apple-touch-icon.png
│   └── favicon.svg
└── src/                  ← código do app
    ├── main.jsx          ← ponto de entrada
    ├── App.jsx           ← o app inteiro
    └── index.css         ← estilos base
```

---

## 💾 Sobre seus dados

Os dados financeiros que você cadastra **ficam SÓ no seu celular** (no armazenamento local do navegador).

- ✅ Privado — ninguém mais tem acesso
- ✅ Funciona offline
- ⚠️ Não sincroniza entre dispositivos — o que cadastrar no celular fica no celular, o que cadastrar no PC fica no PC
- ⚠️ Se limpar os dados do navegador / app, perde tudo. Faz um backup mental dos valores importantes de tempos em tempos.

Se quiser sincronização entre dispositivos no futuro, aí precisa de um servidor + login. Aí já é outro nível de projeto.

---

**Boa sorte!** Qualquer dúvida, é só perguntar. 💚
