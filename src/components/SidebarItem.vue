<template>
  <router-link
    :to="{ path: `/${slugPath}` }"
    class="sidebar-item"
    :class="{ 'is-active': isActive }"
    @click="handleClick"
  >
    <img
        :src="icon"
        alt=""
        class="item-icon-png"
    />

    <span class="item-name" :class="{ 'item-name-bold': isBold }">{{ name }}</span>
  </router-link>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useSidebarStore } from '../stores/sidebar';

const props = defineProps({
  icon: String, // Ce String est maintenant la référence d'importation statique de Vite
  name: String,
  path: String,
  isBold: {
    type: Boolean,
    default: false,
  }
});

const route = useRoute();
const store = useSidebarStore();

const slugify = (text) => text
  .toLowerCase()
  .trim()
  .replace(/[^\w\s-]/g, '')
  .replace(/[\s_-]+/g, '-')
  .replace(/^-+|-+$/g, '');

const slugPath = computed(() => slugify(props.path));

const isActive = computed(() => {
  if (slugify(props.name) === 'accueil' && route.path === '/') {
    return true;
  }
  return route.path.includes(slugPath.value);
});

const handleClick = () => {
  store.setCurrentPage(props.name);
};

// La fonction getImgUrl a été retirée, la prop 'icon' contient déjà le chemin correct.
</script>

<style scoped>
.sidebar-item {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  height: 28px;
  font-size: 14px;
  border-radius: 3px;
  cursor: pointer;
  text-decoration: none;
  color: var(--text-primary);
  margin: 1px 4px 1px 0;
}

.sidebar-item:hover {
  background-color: #313131;
}

.sidebar-item.is-active {
  background-color: #3b3b3b;
  color: var(--text-primary);
  font-weight: 500;
}

.item-icon-png { /* Nouvelle classe pour la balise IMG */
  margin-right: 8px;
  width: 16px;
  height: 16px;
  object-fit: contain; /* S'assure que l'image tient dans le carré */

  /* ---- DEBUT DE LA MODIFICATION ---- */
  /* Applique un filtre pour inverser les couleurs du PNG */
  filter: invert(100%) sepia(100%) saturate(0%) brightness(150%) hue-rotate(0deg);
  /* ---- FIN DE LA MODIFICATION ---- */
}

.item-icon { /* Ancienne classe, peut-être inutilisée maintenant */
  margin-right: 8px;
  font-size: 16px;
  width: 16px;
  text-align: center;
}

.item-name-bold {
  font-weight: bold;
}
</style>