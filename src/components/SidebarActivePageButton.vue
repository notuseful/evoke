<template>
  <button 
    class="active-page-button" 
    :class="{ 'is-floating-locked': store.isFloatingLocked }"
    @click="store.toggleFloatingLocked()"
  >
    <span class="current-page-name">{{ store.currentPage }}</span>
  </button>
</template>

<script setup>
import { useSidebarStore } from '../stores/sidebar';
const store = useSidebarStore();
</script>

<style scoped>
.active-page-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  height: 28px;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-primary);
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.4);
  z-index: 51;
}

.active-page-button:hover {
  background-color: #3b3b3b;
}

.active-page-button.is-floating-locked {
    border-color: var(--accent-blue);
    background-color: #3b3b3b;
}

.current-page-name {
    font-weight: 500;
    max-width: 120px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
</style>