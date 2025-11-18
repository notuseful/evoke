<template>
  <button 
    class="toggle-button" 
    @click="store.toggleSidebar()"
    :class="{ 'is-open': store.isSidebarOpen }"
    title="Basculer la barre latérale"
  >
    <span v-if="store.isSidebarOpen">
      &#9664; 
    </span>
    <span v-else>
      &#9654; 
    </span>
  </button>
</template>

<script setup>
import { useSidebarStore } from '../store/sidebar';

const store = useSidebarStore();
</script>

<style scoped>
.toggle-button {
  position: absolute;
  top: 10px;
  z-index: 20;  
  width: 20px;
  height: 20px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 3px;
  color: var(--text-secondary);
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.toggle-button:hover {
  background-color: #3b3b3b;
  color: var(--text-primary);
}

.toggle-button span {
    display: block;
    line-height: 1;
    transform: translateX(-1px);
}
</style>