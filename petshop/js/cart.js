// Carrinho não precisa de Firebase — tudo vem do localStorage

// ========================================
// ELEMENTOS
// ========================================
const itensContainer = document.getElementById("itens-carrinho");
const resumoSection = document.getElementById("resumo-section");

// ========================================
// NÚMERO DA DONA DO PETSHOP
// ========================================
// Substitua pelo número real com código do país (55) + DDD + número
const WHATSAPP_NUMERO = "5500000000000";

// ========================================
// FUNÇÕES DO CARRINHO
// ========================================
function getCarrinho() {
  return JSON.parse(localStorage.getItem("carrinho")) || [];
}

function salvarCarrinho(carrinho) {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function alterarQuantidade(id, delta) {
  const carrinho = getCarrinho();
  const item = carrinho.find(i => i.id === id);

  if (!item) return;

  item.quantidade += delta;

  if (item.quantidade <= 0) {
    // Remove o item se a quantidade chegou a zero
    const index = carrinho.indexOf(item);
    carrinho.splice(index, 1);
  }

  salvarCarrinho(carrinho);
  renderizar();
}

function removerItem(id) {
  let carrinho = getCarrinho();
  carrinho = carrinho.filter(item => item.id !== id);
  salvarCarrinho(carrinho);
  renderizar();
}

// ========================================
// RENDERIZAR CARRINHO
// ========================================
function renderizar() {
  const carrinho = getCarrinho();

  // Carrinho vazio
  if (carrinho.length === 0) {
    itensContainer.innerHTML = `
      <div class="carrinho-vazio">
        <h2>Seu carrinho está vazio</h2>
        <p>Que tal dar uma olhada nos nossos produtos?</p>
        <br>
        <a href="index.html">← Ver produtos</a>
      </div>
    `;
    resumoSection.innerHTML = "";
    return;
  }

  // Renderiza os itens
  itensContainer.innerHTML = "";

  carrinho.forEach((item) => {
    const subtotal = item.preco * item.quantidade;

    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="item-info">
        <h3>${item.nome}</h3>
        <p class="preco-unit">R$ ${item.preco.toFixed(2)} cada</p>
      </div>
      <div class="item-controles">
        <button class="qtd-btn btn-menos" data-id="${item.id}">−</button>
        <span class="quantidade">${item.quantidade}</span>
        <button class="qtd-btn btn-mais" data-id="${item.id}">+</button>
        <span class="item-subtotal">R$ ${subtotal.toFixed(2)}</span>
        <button class="btn btn-perigo btn-pequeno btn-remover" data-id="${item.id}">Remover</button>
      </div>
    `;

    // Eventos dos botões
    div.querySelector(".btn-menos").addEventListener("click", () => {
      alterarQuantidade(item.id, -1);
    });
    div.querySelector(".btn-mais").addEventListener("click", () => {
      alterarQuantidade(item.id, 1);
    });
    div.querySelector(".btn-remover").addEventListener("click", () => {
      removerItem(item.id);
    });

    itensContainer.appendChild(div);
  });

  // Renderiza o resumo
  const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const totalPreco = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);

  resumoSection.innerHTML = `
    <div class="resumo">
      <div class="resumo-linha">
        <span>Itens no carrinho:</span>
        <span>${totalItens}</span>
      </div>
      <div class="resumo-total">
        <span>Total:</span>
        <span>R$ ${totalPreco.toFixed(2)}</span>
      </div>

      <div class="dados-cliente">
        <input type="text" id="nome-cliente" placeholder="Seu nome">
        <input type="text" id="observacao" placeholder="Observação (opcional)">
      </div>

      <button class="btn-finalizar" id="btn-finalizar">
        Finalizar Pedido pelo WhatsApp
      </button>
    </div>
  `;

  // Evento do botão WhatsApp
  document.getElementById("btn-finalizar").addEventListener("click", finalizarPedido);
}

// ========================================
// FASE 4 — INTEGRAÇÃO WHATSAPP
// ========================================
function finalizarPedido() {
  const nomeCliente = document.getElementById("nome-cliente").value.trim();
  const observacao = document.getElementById("observacao").value.trim();

  if (!nomeCliente) {
    alert("Por favor, informe seu nome.");
    return;
  }

  const carrinho = getCarrinho();

  // Monta a mensagem formatada
  let mensagem = `*Novo Pedido - PetShop*\n\n`;
  mensagem += `*Cliente:* ${nomeCliente}\n`;
  mensagem += `━━━━━━━━━━━━━━━\n`;

  carrinho.forEach((item) => {
    const subtotal = item.preco * item.quantidade;
    mensagem += `\n📦 *${item.nome}*\n`;
    mensagem += `   Qtd: ${item.quantidade} × R$ ${item.preco.toFixed(2)}\n`;
    mensagem += `   Subtotal: *R$ ${subtotal.toFixed(2)}*\n`;
  });

  const total = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);

  mensagem += `\n━━━━━━━━━━━━━━━\n`;
  mensagem += `*TOTAL: R$ ${total.toFixed(2)}*\n`;

  if (observacao) {
    mensagem += `\n📝 *Obs:* ${observacao}\n`;
  }

  mensagem += `\nPedido enviado pelo site 🐾`;

  // Abre o WhatsApp com a mensagem pronta
  const url = `https://wa.me/${5522992443293}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}

// ========================================
// INICIALIZAÇÃO
// ========================================
renderizar();