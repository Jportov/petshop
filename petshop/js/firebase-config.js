// Imports via CDN (funciona sem npm, sem bundler)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";

// Configuração do seu projeto (cole SEUS valores aqui)
const firebaseConfig = {
    apiKey: "AIzaSyAaD4HAqqxUwGuqxJMfFjdd3ZnNjSA9-Do",
    authDomain: "petshop-nomedacliente.firebaseapp.com",
    projectId: "petshop-nomedacliente",
    storageBucket: "petshop-nomedacliente.firebasestorage.app",
    messagingSenderId: "794720961961",
    appId: "1:794720961961:web:9b873de43c48320e33b0b8",
    measurementId: "G-BQRKEYMSXG"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { auth, db };
