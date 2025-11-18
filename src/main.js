import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

// --- Début du bloc d'initialisation Firebase ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { 
    getAuth, 
    signInAnonymously, 
    onAuthStateChanged, 
    signOut, 
    signInWithEmailAndPassword, 
    signInWithCustomToken,
    // NOUVEAU: Import de la fonction nécessaire pour la réinitialisation
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, setLogLevel, doc, setDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
// SUPPRIMÉ: Import de getFunctions et httpsCallable (Cloud Functions)


// Configuration Firebase fournie par l'utilisateur
const firebaseConfig = {
    apiKey: "AIzaSyCMsbTpuX_ZhJX3klUmeZ82tSpbfJrx4qA",
    authDomain: "evoke-projet.firebaseapp.com",
    projectId: "evoke-projet",
    storageBucket: "evoke-projet.firebasestorage.app",
    messagingSenderId: "717847102679",
    appId: "1:717847102679:web:1693ffbaf05026d9249c92",
    measurementId: "G-L0BX2HKK65"
};

const APP_ID_KEY = "default-app-id";

// 1. Initialisation de l'application
const app = initializeApp(firebaseConfig);

// 2. Initialisation des services Firestore et Auth
const db = getFirestore(app);
const auth = getAuth(app);
// SUPPRIMÉ: Initialisation de functions = getFunctions(app);

// Active les logs de débogage pour Firestore
setLogLevel('debug'); 

// 3. Rendre les instances et utilitaires globales (crucial pour les composants)
window.__firestore_utils = { doc, setDoc, onSnapshot };
window.__auth_utils = { 
    onAuthStateChanged, 
    signOut, 
    signInAnonymously, 
    signInWithEmailAndPassword, 
    signInWithCustomToken,
    // NOUVEAU: Ajout des fonctions pour la gestion des utilisateurs (côté client)
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
}; 
// SUPPRIMÉ: window.__functions_utils et window.functions

window.app = app;
window.db = db;
window.auth = auth;
window.appId = APP_ID_KEY; 

console.log("Firebase Init: App ID =", window.appId);
// SUPPRIMÉ: console.log("Firebase Init: Functions ready."); 

// --- Fin du bloc d'initialisation Firebase ---

const vueApp = createApp(App);

const pinia = createPinia();
vueApp.use(pinia);

vueApp.use(router);

vueApp.mount('#app');