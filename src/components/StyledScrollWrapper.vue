<template>
  <div 
    class="styled-scroll-wrapper" 
    :class="[variantClass, { 'no-scroll': !isScrollable }]"
  >
    <div class="scroll-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'blue', 'light'].includes(value),
  },
  isScrollable: {
    type: Boolean,
    default: true,
  }
});

const variantClass = computed(() => `variant-${props.variant}`);
</script>

<style scoped>
.styled-scroll-wrapper {
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  flex-grow: 1;
  position: relative;
}

.scroll-content {
  min-height: 100%;  
}

.styled-scroll-wrapper::-webkit-scrollbar {
  width: var(--scrollbar-width);
}
.styled-scroll-wrapper::-webkit-scrollbar-track {
  background: var(--scrollbar-track);
  border-radius: 10px;
}
.styled-scroll-wrapper::-webkit-scrollbar-thumb {
  border-radius: 10px;
}

.variant-default::-webkit-scrollbar-thumb {
  background-color: var(--scrollbar-thumb-default);
}
.variant-default::-webkit-scrollbar-thumb:hover {
  background-color: #6d6d6d;
}

.variant-blue::-webkit-scrollbar-thumb {
  background-color: var(--scrollbar-thumb-variant-a);
}
.variant-blue::-webkit-scrollbar-thumb:hover {
  background-color: #5aa7ff;
}

.variant-light::-webkit-scrollbar-thumb {
  background-color: var(--scrollbar-thumb-variant-b);
}
.variant-light::-webkit-scrollbar-thumb:hover {
  background-color: #888888;
}

.no-scroll {
    overflow-y: hidden;
}

.styled-scroll-wrapper {
    scrollbar-width: thin;
    scrollbar-color: var(--scrollbar-thumb-default) var(--scrollbar-track);
}
</style>