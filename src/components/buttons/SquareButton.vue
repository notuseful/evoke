<template>
  <button :class="['square-btn', `btn-${variant}`]">
    {{ text }}
  </button>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  // Variantes gérées ici : 'simple', 'bordered', 'transparent', 'glow'
  variant: {
    type: String,
    default: 'simple',
    validator: (value) => ['simple', 'bordered', 'transparent', 'glow'].includes(value)
  }
});
</script>

<style scoped>
/* Style de base unifié (pour ne pas avoir à répéter la taille, la police, etc.) */
.square-btn {
  border: none;
  cursor: pointer;
  font-weight: bold;
  font-size: 1em;
  transition: all 0.3s ease-in-out;
  padding: 12px 25px;
  /* Bordures peu arrondies pour le SquareButton */
  border-radius: 5px; 
  color: white; /* Couleur du texte par défaut */
}

/* ---------------------------------- */
/* Variantes de style */
/* ---------------------------------- */

/* Variante 'simple' : Juste simple (fond sombre uni, texte blanc) */
.btn-simple {
  background-color: #1a1a1a;
}

/* Variante 'bordered' : Bordure noire, fond gris clair à l'intérieur */
.btn-bordered {
  background-color: #f0f0f0;
  border: 2px solid #1a1a1a;
  color: #1a1a1a; /* Texte noir */
}

.btn-bordered:hover {
  background-color: #e0e0e0;
}

/* Variante 'transparent' : Pas de couleur ni de bordure, juste une ombre centrée */
.btn-transparent {
  background-color: transparent;
  border: none;
  color: #1a1a1a; /* Texte noir pour une meilleure visibilité */
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}

.btn-transparent:hover {
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
}


/* Variante 'glow' : Effet de lueur */
.btn-glow {
  background-color: #4a90e2; /* Couleur de base pour le bouton */
  border: none;
  box-shadow: 0 0 10px #4a90e2, 0 0 20px #4a90e2; /* Effet de lueur */
}

.btn-glow:hover {
  box-shadow: 0 0 15px #4a90e2, 0 0 30px #4a90e2, 0 0 45px #4a90e2; /* Lueur plus intense au survol */
}

/* Ajustement pour les petits écrans */
@media (max-width: 600px) {
  .square-btn {
    padding: 10px 20px;
    font-size: 0.9em;
  }
}
</style>