import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

// ========================================
// PROTEÇÃO DA PÁGINA
// ========================================
// Se não estiver logado, volta pro login
onAuthStateChanged(auth, (usuario) => {
  if (!usuario) {
    window.location.href = "index.html";
  } else {
    carregarProdutos();
  }
});

// ========================================
// ELEMENTOS DO HTML
// ========================================
const formTitulo = document.getElementById("form-titulo");
const inputNome = document.getElementById("nome");
const inputPreco = document.getElementById("preco");
const inputCategoria = document.getElementById("categoria");
const inputImagem = document.getElementById("imagemUrl");
const inputDescricao = document.getElementById("descricao");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const btnSair = document.getElementById("btn-sair");
const listaProdutos = document.getElementById("lista-produtos");

// Guarda o ID do produto que está sendo editado (null = criando novo)
let editandoId = null;

// ========================================
// CREATE - Criar / UPDATE - Atualizar
// ========================================
btnSalvar.addEventListener("click", async () => {
  const nome = inputNome.value.trim();
  const preco = parseFloat(inputPreco.value);
  const categoria = inputCategoria.value;
  const imagemUrl = inputImagem.value.trim();
  const descricao = inputDescricao.value.trim();

  // Validação
  if (!nome || !preco || !categoria) {
    alert("Preencha nome, preço e categoria.");
    return;
  }

  try {
    if (editandoId) {
      // UPDATE — atualiza produto existente
      const produtoRef = doc(db, "produtos", editandoId);
      await updateDoc(produtoRef, {
        nome,
        preco,
        categoria,
        imagemUrl,
        descricao
      });
      alert("Produto atualizado!");

    } else {
      // CREATE — cria produto novo
      await addDoc(collection(db, "produtos"), {
        nome,
        preco,
        categoria,
        imagemUrl,
        descricao,
        ativo: true,
        criadoEm: serverTimestamp()
      });
      alert("Produto cadastrado!");
    }

    limparFormulario();
    carregarProdutos();

  } catch (erro) {
    console.error("Erro ao salvar:", erro);
    alert("Erro ao salvar produto.");
  }
});

// ========================================
// READ - Listar produtos
// ========================================
async function carregarProdutos() {
  try {
    const q = query(collection(db, "produtos"), orderBy("criadoEm", "desc"));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      listaProdutos.innerHTML = '<tr><td colspan="5" class="msg-vazio">Nenhum produto cadastrado.</td></tr>';
      return;
    }

    listaProdutos.innerHTML = "";

    snapshot.forEach((documento) => {
      const produto = documento.data();
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td data-label="Nome">${produto.nome}</td>
        <td data-label="Categoria">${produto.categoria}</td>
        <td data-label="Preço">R$ ${produto.preco.toFixed(2)}</td>
        <td data-label="Ativo">${produto.ativo ? "Sim" : "Não"}</td>
        <td data-label="Ações">
          <button class="btn btn-primario btn-pequeno btn-editar" data-id="${documento.id}">Editar</button>
          <button class="btn btn-perigo btn-pequeno btn-excluir" data-id="${documento.id}">Excluir</button>
        </td>
      `;

      // Adiciona evento no botão Editar
      tr.querySelector(".btn-editar").addEventListener("click", () => {
        editandoId = documento.id;
        formTitulo.textContent = "Editar Produto";
        inputNome.value = produto.nome;
        inputPreco.value = produto.preco;
        inputCategoria.value = produto.categoria;
        inputImagem.value = produto.imagemUrl || "";
        inputDescricao.value = produto.descricao || "";
        btnCancelar.style.display = "inline-block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      // Adiciona evento no botão Excluir
      tr.querySelector(".btn-excluir").addEventListener("click", async () => {
        if (confirm("Tem certeza que quer excluir este produto?")) {
          try {
            await deleteDoc(doc(db, "produtos", documento.id));
            carregarProdutos();
          } catch (erro) {
            console.error("Erro ao excluir:", erro);
            alert("Erro ao excluir produto.");
          }
        }
      });

      listaProdutos.appendChild(tr);
    });

  } catch (erro) {
    console.error("Erro ao carregar produtos:", erro);
    listaProdutos.innerHTML = '<tr><td colspan="5" class="msg-vazio">Erro ao carregar produtos.</td></tr>';
  }
}

// ========================================
// FUNÇÕES AUXILIARES
// ========================================
function limparFormulario() {
  editandoId = null;
  formTitulo.textContent = "Novo Produto";
  inputNome.value = "";
  inputPreco.value = "";
  inputCategoria.value = "";
  inputImagem.value = "";
  inputDescricao.value = "";
  btnCancelar.style.display = "none";
}

// Cancelar edição
btnCancelar.addEventListener("click", limparFormulario);

// Logout
btnSair.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});