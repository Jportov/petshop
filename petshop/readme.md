markdown# PetShop - E-commerce com WhatsApp

Site e-commerce para petshop com painel administrativo e finalização de pedidos pelo WhatsApp.

## Funcionalidades

- Vitrine de produtos com filtro por categoria
- Carrinho de compras (salvo no navegador)
- Finalização de pedido via WhatsApp com mensagem formatada
- Painel admin protegido por login
- CRUD completo de produtos (criar, editar, excluir)
- Layout responsivo (desktop e mobile)

## Tecnologias

- HTML, CSS e JavaScript puro
- Firebase Firestore (banco de dados)
- Firebase Authentication (login do admin)
- Netlify (hospedagem gratuita)

## Como acessar

- **Site:** https://SEU-SITE.netlify.app
- **Painel admin:** https://SEU-SITE.netlify.app/admin

## Guia para a dona do petshop

### Acessar o painel

1. Entre em `https://SEU-SITE.netlify.app/admin`
2. Faça login com o email e senha fornecidos

### Cadastrar um produto

1. Preencha o nome, preço e categoria
2. Cole a URL de uma imagem (use o https://imgbb.com para hospedar fotos)
3. Clique em "Salvar Produto"

### Editar um produto

1. Clique em "Editar" ao lado do produto
2. Altere os campos desejados
3. Clique em "Salvar Produto"

### Excluir um produto

1. Clique em "Excluir" ao lado do produto
2. Confirme a exclusão

## Configurações técnicas

### Trocar o número do WhatsApp

Abra o arquivo `js/cart.js` e altere a linha:
const WHATSAPP_NUMERO = "5500000000000";

Use o formato: 55 + DDD + número (sem espaços ou traços).

### Alterar categorias

Edite os `<option>` nos arquivos `index.html` e `admin/dashboard.html`.

## Estrutura do projeto
petshop/
├── index.html          (vitrine)
├── cart.html            (carrinho)
├── admin/
│   ├── index.html       (login admin)
│   └── dashboard.html   (painel CRUD)
├── css/
│   └── style.css        (estilos)
├── js/
│   ├── firebase-config.js
│   ├── auth.js
│   ├── admin.js
│   ├── store.js
│   └── cart.js
└── README.md

## Autor

Desenvolvido por João Victor Porto — 2026