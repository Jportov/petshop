import {
  collection,
  getDocs,
  orderBy,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
import { db } from "./firebase-config.js";

// ========================================
// ELEMENTOS
// ========================================
const grid = document.getElementById("produtos-grid");
const filtros = document.getElementById("filtros");
const btnCarrinho = document.getElementById("btn-carrinho");

// ========================================
// CARRINHO (localStorage)
// ========================================
function getCarrinho() {
  return JSON.parse(localStorage.getItem("carrinho")) || [];
}

function salvarCarrinho(carrinho) {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContador();
}

function adicionarAoCarrinho(produto) {
  const carrinho = getCarrinho();

  // Verifica se o produto já está no carrinho
  const existente = carrinho.find(item => item.id === produto.id);

  if (existente) {
    existente.quantidade += 1;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }

  salvarCarrinho(carrinho);
  alert(`${produto.nome} adicionado ao carrinho!`);
}

function atualizarContador() {
  const carrinho = getCarrinho();
  const total = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  btnCarrinho.textContent = `Carrinho (${total})`;
}

// ========================================
// CARREGAR PRODUTOS DO FIRESTORE
// ========================================
let todosProdutos = [];

async function carregarProdutos() {
  try {
    const q = query(
      collection(db, "produtos"),
      where("ativo", "==", true),
      orderBy("criadoEm", "desc")
    );
    const snapshot = await getDocs(q);

    todosProdutos = [];
    snapshot.forEach((documento) => {
      todosProdutos.push({ id: documento.id, ...documento.data() });
    });

    renderizarProdutos(todosProdutos);

  } catch (erro) {
    console.error("Erro ao carregar produtos:", erro);
    grid.innerHTML = '<p class="msg-vazio">Erro ao carregar produtos.</p>';
  }
}

// ========================================
// RENDERIZAR PRODUTOS NA TELA
// ========================================
function renderizarProdutos(produtos) {
  if (produtos.length === 0) {
    grid.innerHTML = '<p class="msg-vazio">Nenhum produto encontrado.</p>';
    return;
  }

  grid.innerHTML = "";

  produtos.forEach((produto) => {
    const card = document.createElement("div");
    card.className = "card";

    // Se não tem imagem, usa um placeholder cinza
    const imagem = produto.imagemUrl
      ? `<img src="${produto.imagemUrl}" alt="${produto.nome}">`
      : `<div class="sem-imagem">Sem imagem</div>`;

    card.innerHTML = `
      ${imagem}
      <div class="card-info">
        <p class="categoria">${produto.categoria}</p>
        <h3>${produto.nome}</h3>
        <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
        <button class="btn-adicionar">Adicionar ao Carrinho</button>
      </div>
    `;

    // Evento do botão adicionar
    card.querySelector(".btn-adicionar").addEventListener("click", () => {
      adicionarAoCarrinho({
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco
      });
    });

    grid.appendChild(card);
  });
}

// ========================================
// FILTROS POR CATEGORIA
// ========================================
filtros.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filtro-btn")) return;

  // Atualiza o botão ativo
  document.querySelectorAll(".filtro-btn").forEach(btn => btn.classList.remove("ativo"));
  e.target.classList.add("ativo");

  const categoria = e.target.dataset.categoria;

  if (categoria === "todos") {
    renderizarProdutos(todosProdutos);
  } else {
    const filtrados = todosProdutos.filter(p => p.categoria === categoria);
    renderizarProdutos(filtrados);
  }
});

// ========================================
// INICIALIZAÇÃO
// ========================================
atualizarContador();
carregarProdutos();