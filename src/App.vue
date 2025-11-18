/// App.vue //// 
<template>
  <div v-if="store.authReady" class="auth-wrapper" @click="handleAppClick">
    <Login v-if="!isAuthenticated" />

    <div v-else class="notion-app-container" :class="{ 'sidebar-closed': !store.isSidebarOpen && !isMobilePortrait }">
      
      <button 
        v-if="isMobilePortrait && !store.isFloating" 
        class="mobile-burger-button"
        @click.stop="store.setFloating(true)"
        title="Ouvrir le menu"
      >
        &#9776;
      </button>

      <Sidebar v-if="store.isSidebarOpen && !isMobilePortrait" ref="sidebarRef" />
      
      <button
        v-if="store.isSidebarOpen && !isMobilePortrait"
        class="toggle-button-open"
        @click.stop="store.toggleSidebar()"
        title="Rétracter la barre latérale"
      >
        &#9664;
      </button>

      <div
        v-if="!store.isSidebarOpen && !isMobilePortrait"
        class="floating-controls-area-detector"
        @click.self="handleAppClick"
      >
        <button
          class="toggle-button-closed"
          @click.stop="store.toggleSidebar()"
          title="Afficher la barre latérale (Ouverture permanente)"
        >
          &#9654;
        </button>

        <SidebarActivePageButton 
          class="active-page-button-position" 
          ref="pageButtonRef"
        />
        
        <Sidebar
          v-if="store.isFloating && !isMobilePortrait"
          :is-floating="true"
          ref="floatingSidebarRef"
        />
      </div>
      
      <Sidebar
        v-if="isMobilePortrait && store.isFloating"
        :is-floating="true"
        :is-mobile-mode="true"
        ref="floatingSidebarRef"
        @close-mobile-sidebar="store.setFloating(false)"
      />
      
      <main class="content-area">
        <router-view />
      </main>
    </div>
  </div>

  <div v-else class="loading-screen">
    Chargement de l'application EVOKE...
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onBeforeUnmount, watch, nextTick } from 'vue';
import Sidebar from './components/Sidebar.vue';
import SidebarActivePageButton from './components/SidebarActivePageButton.vue';
import Login from './views/Login.vue';
import { useSidebarStore } from './stores/sidebar.js';

const store = useSidebarStore();

const sidebarRef = ref(null);
const floatingSidebarRef = ref(null);
const pageButtonRef = ref(null);

const isAuthenticated = computed(() => !!store.userRole);

// --- LOGIQUE MOBILE / REDIMENSIONNEMENT ---
const windowSize = ref({ width: window.innerWidth, height: window.innerHeight });

const updateWindowSize = () => {
    windowSize.value = { width: window.innerWidth, height: window.innerHeight };
};

onMounted(() => {
    window.addEventListener('resize', updateWindowSize);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', updateWindowSize);
});

const isMobilePortrait = computed(() => {
    return windowSize.value.width < windowSize.value.height;
});
// ------------------------------------------

let currentButtonEl = null;
let currentFloatingSidebarEl = null;

const handleMouseEnterElement = () => {
  if (!store.isFloatingLocked) {
    store.setFloating(true);
  }
};

const handleMouseLeaveElement = () => {
  if (isMobilePortrait.value || store.isFloatingLocked) return; 
    
  setTimeout(() => {
      const buttonEl = currentButtonEl;
      const sidebarEl = currentFloatingSidebarEl;

      const isMouseOverButton = buttonEl && buttonEl.matches(':hover');
      const isMouseOverSidebar = sidebarEl && sidebarEl.matches(':hover');

      if (!isMouseOverButton && !isMouseOverSidebar) {
          store.setFloating(false);
      }
  }, 50); 
};


const handleAppClick = (event) => {
  // Gestion du clic en dehors du sidebar flottant (Mobile ou Desktop Lock)
  if (store.isFloatingLocked || (isMobilePortrait.value && store.isFloating)) {
    const sidebarEl = floatingSidebarRef.value ? floatingSidebarRef.value.$el : null;
    const buttonEl = pageButtonRef.value ? pageButtonRef.value.$el : null;
    const burgerEl = document.querySelector('.mobile-burger-button'); 

    const isClickInsideSidebar = sidebarEl && sidebarEl.contains(event.target);
    const isClickInsideButton = buttonEl && buttonEl.contains(event.target);
    const isClickInsideBurger = burgerEl && burgerEl.contains(event.target);

    // Sur mobile : ferme si clic en dehors de la sidebar ET du burger
    if (isMobilePortrait.value && store.isFloating) {
        if (!isClickInsideSidebar && !isClickInsideBurger) {
            store.setFloating(false); 
        }
    } 
    // Sur desktop : déverrouille si clic en dehors de la sidebar ET du bouton
    else if (store.isFloatingLocked) {
        if (!isClickInsideSidebar && !isClickInsideButton) {
            store.toggleFloatingLocked();
        }
    }
  }
};

const removeListeners = () => {
  if (currentButtonEl) {
    currentButtonEl.removeEventListener('mouseenter', handleMouseEnterElement);
    currentButtonEl.removeEventListener('mouseleave', handleMouseLeaveElement);
    currentButtonEl = null; 
  }
  if (currentFloatingSidebarEl) {
      currentFloatingSidebarEl.removeEventListener('mouseenter', handleMouseEnterElement);
      currentFloatingSidebarEl.removeEventListener('mouseleave', handleMouseLeaveElement);
      currentFloatingSidebarEl = null;
  }
};

const observeElements = () => {
  if (isMobilePortrait.value) {
      removeListeners(); 
      return;
  }
  
  removeListeners(); 
  
  // 1. Attacher au Bouton de page active (Desktop seulement)
  if (pageButtonRef.value) {
    const buttonEl = pageButtonRef.value.$el;
    if (buttonEl) {
      buttonEl.addEventListener('mouseenter', handleMouseEnterElement);
      buttonEl.addEventListener('mouseleave', handleMouseLeaveElement);
      currentButtonEl = buttonEl; 
    }
  } else if (!store.isSidebarOpen) {
    setTimeout(observeElements, 50); 
  }
  
  // 2. Attacher au Panneau Latéral Flottant (Desktop seulement)
  nextTick(() => {
    if (store.isFloating && floatingSidebarRef.value) {
        const sidebarEl = floatingSidebarRef.value.$el;
        if (sidebarEl) {
            sidebarEl.addEventListener('mouseenter', handleMouseEnterElement);
            sidebarEl.addEventListener('mouseleave', handleMouseLeaveElement);
            currentFloatingSidebarEl = sidebarEl;
        }
    }
  });
};

// --- Observation des changements d'état ---
watch(() => [store.isSidebarOpen, store.isFloating, isMobilePortrait.value], ([isOpened, isFloating, isMobile]) => {
  if (!isMobile) {
      if (!isOpened) {
        setTimeout(() => {
            observeElements();
        }, 50); 
      } else {
        removeListeners();
        store.setFloating(false); 
      }
      
      if (!isOpened && isFloating) {
          nextTick(() => {
              if (floatingSidebarRef.value) {
                  observeElements();
              }
          });
      }
  } else {
      // Logique pour le passage en mode mobile
      removeListeners(); 
      if (store.isSidebarOpen) {
         store.toggleSidebar();
      }
  }
}, { immediate: true });


// --- Logique d'authentification ---
onMounted(() => {
  const auth = window.auth;
  const db = window.db;
  const appId = window.appId;
  const { doc, onSnapshot } = window.__firestore_utils || {};
  const { onAuthStateChanged, signOut } = window.__auth_utils || {};

  if (!auth || !db || !doc || !onSnapshot || !onAuthStateChanged || !signOut) {
    console.error("Erreur critique: Les utilitaires Firebase ne sont pas disponibles globalement.");
    store.setAuthReady(true);
    return;
  }

  let unsubscribeRoleListener = () => {}; 

  onAuthStateChanged(auth, async (user) => {
    unsubscribeRoleListener(); 

    if (user) {
      if (user.isAnonymous) {
        await signOut(auth);
        store.setUserRole(null);
        store.setAuthReady(true);
        return;
      }

      const roleDocRef = doc(db, `artifacts/${appId}/users/${user.uid}/userProfile/profile`);

      unsubscribeRoleListener = onSnapshot( 
        roleDocRef,
        (docSnap) => {
          if (docSnap.exists()) {
            const role = docSnap.data().role;
            store.setUserRole(role || 'standard');
          } else {
            store.setUserRole(null);
            signOut(auth);
          }
          store.setAuthReady(true);
        },
        () => {
          store.setUserRole(null);
          store.setAuthReady(true);
        }
      );
    } else {
      store.setUserRole(null);
      store.setAuthReady(true);
    }
  });
});

onBeforeUnmount(() => {
  removeListeners();
});
</script>

<style scoped>
.loading-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  font-size: 24px;
  color: var(--text-primary);
  background-color: var(--bg-primary);
}

.notion-app-container {
  display: flex;
  height: 100%;
  width: 100%;
  position: relative;
}

.content-area {
  flex-grow: 1;
  overflow-y: auto;
  padding: 0;
  width: 100%;
}

.floating-controls-area-detector {
  position: fixed;
  top: 0;
  left: 0;
  width: 50px; 
  height: 100vh;
  z-index: 50;
}

/* Styles uniformes pour les boutons de bascule (Desktop) */
.toggle-button-closed,
.toggle-button-open {
  position: fixed; 
  top: 10px;
  z-index: 51; 
  width: 28px; 
  height: 28px; 
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 4px; 
  color: var(--text-secondary);
  font-size: 14px; 
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.toggle-button-closed {
  left: 10px;
}

.toggle-button-open {
  z-index: 20; 
  left: calc(var(--sidebar-width) + 5px); 
}

.toggle-button-open:hover {
  background-color: var(--bg-secondary); 
  color: var(--text-secondary); 
}

.active-page-button-position {
  position: absolute;
  top: 10px;
  left: 10px;
  transform: translateX(38px);
  z-index: 51;
}

.auth-wrapper {
  width: 100%;
  height: 100%;
}

/* STYLES MOBILE */
.mobile-burger-button {
    position: fixed;
    top: 10px;
    left: 10px;
    z-index: 100;
    width: 36px;
    height: 36px;
    background-color: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 4px;
    color: var(--text-primary);
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
</style>