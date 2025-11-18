<template>
  <button :class="['round-btn', `btn-${variant}`]">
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
  variant: {
    type: String,
    default: 'simple-black',
    validator: (value) => [
      'simple-white',
      'simple-black',
      'bordered-white',
      'bordered-black',
      'transparent',
      'blur',
      'glow'
    ].includes(value)
  },
  type: {
    type: String,
    default: 'button'
  },
  disabled: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.round-btn {
  --anim--hover-time: 400ms;
  --anim--hover-ease: cubic-bezier(0.25, 1, 0.5, 1);
  --border-width: clamp(1px, 0.0625em, 4px);
  font-weight: bold;
  font-size: 1em;
  transition: all 0.3s ease-in-out;
  color: white;
}

.round-btn {
  border: none;
  cursor: pointer;
  padding: 12px 25px;
  border-radius: 5px;
  color: inherit;
  transition: background-color 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, transform 0.1s;
}

.btn-simple-black {
  background-color: #1a1a1a;
  color: white;
}
.btn-simple-black:hover {
  background-color: #333333;
}

.btn-simple-white {
  background-color: white;
  color: #1a1a1a;
  border: 1px solid #1a1a1a;
}
.btn-simple-white:hover {
  background-color: #f0f0f0;
}

.btn-bordered-black {
  background-color: #f0f0f0;
  border: 2px solid #1a1a1a;
  color: #1a1a1a;
}
.btn-bordered-black:hover {
  background-color: #e0e0e0;
}

.btn-bordered-white {
  background-color: #1a1a1a;
  border: 2px solid white;
  color: white;
}
.btn-bordered-white:hover {
  background-color: #333333;
  border-color: #f0f0f0;
}

.btn-transparent {
  background-color: transparent;
  border: none;
  color: #1a1a1a;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
}
.btn-transparent:hover {
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
}

.btn-blur {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid #1a1a1a;
  color: #1a1a1a;
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}
.btn-blur:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.btn-glow {
  background-color: #4a90e2;
  border: none;
  box-shadow: 0 0 10px #4a90e2, 0 0 20px #4a90e2;
}
.btn-glow:hover {
  box-shadow: 0 0 15px #4a90e2, 0 0 30px #4a90e2, 0 0 45px #4a90e2;
}

@media (max-width: 600px) {
  .round-btn {
    padding: 10px 20px;
    font-size: 0.9em;
  }
}

.round-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  filter: grayscale(100%);
}
</style>
