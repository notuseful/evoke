import { defineStore } from 'pinia';

export const useSidebarStore = defineStore('sidebar', {
  state: () => ({
    isSidebarOpen: true,
    isFloating: false,
    isFloatingLocked: false,
    currentPage: 'Bienvenue sur EVOKE !',
    userRole: null,
    authReady: false,
  }),
  actions: {
    setCurrentPage(pageName) {
      this.currentPage = pageName;
    },
    toggleSidebar() {
      this.isFloating = false;
      this.isFloatingLocked = false;
      this.isSidebarOpen = !this.isSidebarOpen;
    },
    setFloating(value) {
        if (!this.isFloatingLocked) {
            this.isFloating = value;
        }
    },
    toggleFloatingLocked() {
        this.isFloatingLocked = !this.isFloatingLocked;
        this.isFloating = this.isFloatingLocked;
    },
    setUserRole(role) {
        this.userRole = role;
    },
    setAuthReady(status) {
        this.authReady = status;
    }
  },
  getters: {
    isAdmin: (state) => state.userRole === 'admin',
    isStandard: (state) => state.userRole === 'standard',
  }
});