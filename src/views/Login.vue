<template>
  <div id="login-overlay" class="overlay active">
    <div class="login-box">
      <div class="login-header">
        <div class="loader-wrapper">
          <div class="loader"></div>
          <img 
            :src="logoImagePath" 
            alt="Logo EVOKE" 
            class="logo-e"
            id="logo-e-animation"
          />
          <span class="loader-letter">V</span>
          <span class="loader-letter">O</span>
          <span class="loader-letter">K</span>
          <span class="loader-letter">E</span>
        </div>
      </div>

      <form @submit.prevent="handleLogin" id="login-form" novalidate>
        <div class="inputGroup" :class="{ 'input-filled': email.length > 0 }">
            <input 
                v-model="email" 
                type="email" 
                required 
                id="username"
                autocomplete="username"
                class="auth-form-input"
                @blur="checkEmailValidity"
            />
            <label for="username">identifiant</label>
        </div>

        <div class="inputGroup" :class="{ 'input-filled': password.length > 0 }">
            <input 
                v-model="password" 
                :type="passwordInputType" 
                required 
                id="password"
                autocomplete="current-password"
                class="auth-form-input"
            />
            <label for="password">clé de sécurite</label>
            <img 
                :src="passwordInputType === 'password' ? hideImagePath : showImagePath" 
                :alt="passwordInputType === 'password' ? 'Afficher le mot de passe' : 'Masquer le mot de passe'" 
                class="toggle-password" 
                id="toggle-password" 
                @click="togglePasswordVisibility"
            />
        </div>
        
        <RoundButton
            :text="isLoading ? 'Connexion en cours...' : 'SE CONNECTER'"
            variant="simple-white"
            type="submit"
            :disabled="isLoading"
            class="auth-form-button"
            id="login-button"
        />
      </form>
      
      <div class="status-message-wrapper">
        <p 
          id="login-message" 
          class="status-message"
          :class="[statusClass, { 'hidden': errorMessage.length === 0 }]"
        >
          {{ errorMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import RoundButton from '../components/buttons/RoundButton.vue';

import hidePath from '/src/assets/default/images/png/hide.png';
import showPath from '/src/assets/default/images/png/show.png';
import logoPath from '/src/assets/default/images/png/logo.png';
import successAudioPath from '/src/assets/default/audio/successful.mp3';
import failedAudioPath from '/src/assets/default/audio/failed.mp3';

const hideImagePath = ref(hidePath);
const showImagePath = ref(showPath);
const logoImagePath = ref(logoPath);

const email = ref('');
const password = ref('');
const passwordInputType = ref('password');
const errorMessage = ref('');
const isLoading = ref(false);

const statusClass = computed(() => {
    if (errorMessage.value === 'validé') return 'message-valid';
    if (errorMessage.value === 'refusé') return 'message-error';
    return '';
});

const playAudio = (path) => {
    try {
        const audio = new Audio(path);
        audio.volume = 0.5;
        audio.play().catch(e => console.warn("Impossible de jouer l'audio:", e.message));
    } catch (e) {
        console.error("Erreur audio:", e);
    }
};

const checkEmailValidity = () => {};

const handleLogin = async () => {
    isLoading.value = true;
    errorMessage.value = '';

    const auth = window.auth;
    const { signInWithEmailAndPassword } = window.__auth_utils || {};
    
    if (!auth || !signInWithEmailAndPassword) {
        errorMessage.value = "Erreur: Les utilitaires d'authentification ne sont pas disponibles.";
        isLoading.value = false;
        playAudio(failedAudioPath);
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email.value, password.value);
        errorMessage.value = 'validé';
        playAudio(successAudioPath);
    } catch (error) {
        console.error("Erreur de connexion:", error);
        errorMessage.value = 'refusé';
        playAudio(failedAudioPath);
    } finally {
        isLoading.value = false;
    }
};

const togglePasswordVisibility = () => {
    passwordInputType.value = passwordInputType.value === 'password' ? 'text' : 'password';
};
</script>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: black;
  display: flex;
  justify-content: center;
  align-items: center; 
  z-index: 9999;
  opacity: 1; 
  visibility: visible;
  transition: opacity 0.3s, visibility 0.3s;
  flex-direction: column; 
}

.login-box {
  padding: 30px 40px;
  border-radius: 10px;
  width: 100%;
  max-width: 400px;
  text-align: center;
  margin-top: 0; 
}

.card-title {
  font-size: 20px;
  text-align: center;
  margin-bottom: 30px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
}

.login-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
}

.inputGroup {
  font-family: 'Segoe UI', sans-serif;
  margin: 1.2em 0;
  position: relative;
  background-color: transparent;
}

.inputGroup input {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  outline: none;
  border: 2px solid rgba(255, 255, 255, 0.3);
  background-color: transparent;
  color: white;
  border-radius: 8px;
  transition: all 0.3s ease;
  padding-right: 40px;
  backdrop-filter: blur(2px);
}

.inputGroup.input-filled input ~ label {
  top: 0;
  left: 18px;
  font-size: 13px;
  color: white; 
  background: black; 
  backdrop-filter: blur(5px);
  border-radius: 4px;
  padding: 0 6px;
  text-shadow: none;
}

.inputGroup input:focus,
.inputGroup input:valid {
  background-color: transparent !important;
  color: white;
  border-color: rgba(255, 255, 255, 0.7);
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.15);
}

.inputGroup label {
  position: absolute;
  left: 12px;
  top: 35%; /* Correction ici: Ajusté pour un meilleur centrage vertical */
  transform: translateY(-50%);
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  background-color: transparent;
  padding: 0 5px;
  pointer-events: none;
  transition: all 0.3s ease;
}

.inputGroup input:focus ~ label,
.inputGroup input:valid ~ label {
  top: 0;
  left: 18px;
  font-size: 13px;
  color: white; 
  background: black; 
  backdrop-filter: blur(5px);
  border-radius: 4px;
  padding: 0 6px;
  text-shadow: none;
}

.inputGroup input:invalid {
    box-shadow: none !important; 
    border-color: rgba(255, 255, 255, 0.3);
}

.inputGroup .toggle-password {
  position: absolute;
  right: 10px;
  top: 40%;
  transform: translateY(-50%);
  cursor: pointer;
  width: 22px;
  height: 22px;
  padding: 2px;
  filter: invert(1);
  display: block; 
  box-sizing: content-box; 
}

input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0px 1000px transparent inset !important;
  -webkit-text-fill-color: white !important;
  background-color: transparent !important;
  transition: background-color 9999s ease-in-out 0s;
}

.inputGroup input:-webkit-autofill ~ label {
  top: 0;
  left: 18px;
  font-size: 13px;
  color: white; 
  background: black; 
  border-radius: 4px;
  padding: 0 6px;
  text-shadow: none;
}

.auth-form-button { 
  width: 100%;
  margin-top: 15px;
}

.status-message-wrapper {
    min-height: 50px; 
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-start;
}

.status-message {
    margin-top: 0; 
    font-weight: bold;
    min-height: 0; 
    font-size: 16px;
    padding: 8px 0;
}

.hidden {
    visibility: hidden;
}

.message-error { color: #ff4d4d; }
.message-valid { color: #4CAF50; }

.loader-wrapper {
  position: relative;
  display: flex; 
  align-items: center; 
  justify-content: center;
  height: 40px;
  width: auto;
  margin-top: -8px; 
  font-family: "Poppins", sans-serif;
  font-size: 3.0em; 
  font-weight: 800; 
  user-select: none;
  color: white;
}

.loader-wrapper .logo-e {
  display: block; 
  height: 1em; 
  width: auto;
  transform: translateY(10%);
  opacity: 0;
  animation: loader-letter-anim 4s infinite linear;
  animation-delay: 0.1s; 
  z-index: 2;
  filter: brightness(0) invert(1); 
  object-fit: contain; 
}

.loader-letter {
  display: block; 
  opacity: 0;
  animation: loader-letter-anim 4s infinite linear;
  z-index: 2;
}

.logo-e { animation-delay: 0.1s; }
.loader-letter:nth-of-type(1) { animation-delay: 0.205s; }
.loader-letter:nth-of-type(2) { animation-delay: 0.31s; }
.loader-letter:nth-of-type(3) { animation-delay: 0.415s; }
.loader-letter:nth-of-type(4) { animation-delay: 0.521s; }

.loader {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  z-index: 1;
  background-color: transparent;
  mask: repeating-linear-gradient(90deg, transparent 0, transparent 6px, black 7px, black 8px);
}

.loader::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(circle at 50% 50%, #ff0 0%, transparent 50%),
    radial-gradient(circle at 45% 45%, #f00 0%, transparent 45%),
    radial-gradient(circle at 55% 55%, #0ff 0%, transparent 45%),
    radial-gradient(circle at 45% 55%, #0f0 0%, transparent 45%),
    radial-gradient(circle at 55% 45%, #00f 0%, transparent 45%);
  mask: radial-gradient(circle at 50% 50%, transparent 0%, transparent 10%, black 25%);
  animation: transform-animation 2s infinite alternate, opacity-animation 4s infinite;
  animation-timing-function: cubic-bezier(0.6, 0.8, 0.5, 1);
}

@keyframes transform-animation {
  0% { transform: translate(-55%); }
  100% { transform: translate(55%); }
}

@keyframes opacity-animation {
  0%, 100% { opacity: 0; }
  15% { opacity: 1; }
  65% { opacity: 0; }
}

@keyframes loader-letter-anim {
  0% { opacity: 0; }
  5% { opacity: 1; text-shadow: 0 0 4px #fff; transform: scale(1.1) translateY(-2px); }
  20% { opacity: 0.2; }
  100% { opacity: 0; }
}
</style>