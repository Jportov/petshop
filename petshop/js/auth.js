import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";
import { auth } from "./firebase-config.js";

const btnLogin = document.getElementById("btn-login");
const inputEmail = document.getElementById("email");
const inputSenha = document.getElementById("senha");
const msgErro = document.getElementById("msg-erro");

btnLogin.addEventListener("click", async () => {
  // Pega os valores dos campos
  const email = inputEmail.value.trim();
  const senha = inputSenha.value;

  // Validação básica antes de mandar pro Firebase
  if (!email || !senha) {
    mostrarErro("Preencha todos os campos.");
    return;
  }

  try {
    // Tenta fazer login no Firebase Auth
    await signInWithEmailAndPassword(auth, email, senha);

    // Se chegou aqui, deu certo — redireciona pro painel
    window.location.href = "dashboard.html";

  } catch (erro) {
    // Trata os erros mais comuns do Firebase Auth
    console.error("Erro no login:", erro.code);

    switch (erro.code) {
      case "auth/user-not-found":
      case "auth/invalid-credential":
        mostrarErro("Email ou senha incorretos.");
        break;
      case "auth/too-many-requests":
        mostrarErro("Muitas tentativas. Aguarde um momento.");
        break;
      default:
        mostrarErro("Erro ao fazer login. Tente novamente.");
    }
  }
});

function mostrarErro(mensagem) {
  msgErro.textContent = mensagem;
  msgErro.style.display = "block";
}