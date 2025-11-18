<template>
    <aside
        class="sidebar-container"
        :class="{ 'is-floating': isFloating, 'is-mobile-mode': isMobileMode }"
    >
        <div class="sidebar-header">
            <img
                :src="logoPath"
                alt="Logo"
                class="workspace-logo"
            />
            <span class="workspace-name">Espace de travail</span>

            <button
                v-if="isMobileMode"
                class="mobile-close-button"
                @click="$emit('close-mobile-sidebar')"
                title="Fermer le menu"
            >
                &times;
            </button>

        </div>

        <StyledScrollWrapper variant="default" is-scrollable>
            <div
                v-for="(group, groupName) in groupedPages"
                :key="groupName"
                :class="['sidebar-section', { 'admin-section-container': groupName === 'Administration' }]"
            >

                <template v-if="groupName !== 'Standard'">
                    <div
                        :class="['section-title', { 'admin-title': groupName === 'Administration', 'section-toggle-title': groupName !== 'Administration' }]"
                        @click="toggleSection(groupName)"
                    >
                        {{ groupName }}
                        <span class="chevron" v-if="groupName !== 'Standard'">
                                {{ getSectionState(groupName) ? '&#9660;' : '&#9650;' }}
                        </span>
                    </div>
                </template>

                <div v-show="getSectionState(groupName)" :class="{ 'admin-links': groupName === 'Administration' }">
                    <SidebarItem
                        v-for="item in group.items"
                        :key="item.path"
                        :icon="item.icon"
                        :name="item.name"
                        :path="item.path"
                        @click="handleSidebarClick"
                    />
                </div>

            </div>
        </StyledScrollWrapper>

        <div class="sidebar-footer">
            <span class="user-icon" @click="handleLogout">🚪</span>
            <span class="user-info" @click="handleLogout">Déconnexion ({{ store.userRole }})</span>
            <span class="settings-icon">⚙️</span>
        </div>
    </aside>
</template>

<script setup>
import { ref, defineEmits, computed } from 'vue';
import { useRouter } from 'vue-router';
import SidebarItem from './SidebarItem.vue';
import StyledScrollWrapper from './StyledScrollWrapper.vue';
import { useSidebarStore } from '../stores/sidebar';
// Import des pages et du chemin du logo depuis le routeur
// WORKSPACE_LOGO_PATH contient maintenant le chemin public correct suite à l'importation statique
import { pages, WORKSPACE_LOGO_PATH } from '../router/index.js';

const store = useSidebarStore();
const router = useRouter();
const logoPath = WORKSPACE_LOGO_PATH; // Le chemin du logo est maintenant correct pour la build

// --- Gestion de l'état d'ouverture des sections ---
const sectionOpenStates = ref({
    'Standard': true,
    'Ressources Humaines': true,
    'Messagerie': true,
    'Production': true,
    'Formation': true,
    'Paramètres': true,
    'Administration': true,
});

const getSectionState = (name) => {
    if (name === 'Standard') return true;
    if (name === 'Administration') return sectionOpenStates.value['Administration'] && store.isAdmin;
    return sectionOpenStates.value[name];
};

const toggleSection = (name) => {
    if (name === 'Standard') return;
    sectionOpenStates.value[name] = !sectionOpenStates.value[name];
};
// --- Fin Gestion de l'état d'ouverture des sections ---

const props = defineProps({
    isFloating: {
        type: Boolean,
        default: false,
    },
    isMobileMode: {
        type: Boolean,
        default: false,
    }
});

const emit = defineEmits(['close-mobile-sidebar']);

const groupedPages = computed(() => {
    const groups = {};
    let currentSection = 'Standard';

    pages.forEach(page => {
        if (page.isSection) {
            currentSection = page.name;
            if (currentSection === 'Administration' && !store.isAdmin) {
                return;
            }
            if (!groups[currentSection]) {
                groups[currentSection] = { items: [] };
            }
            return;
        }

        if (page.adminOnly && !store.isAdmin) {
            return;
        }

        const section = page.adminOnly ? 'Administration' : currentSection;

        if (!groups[section]) {
            groups[section] = { items: [] };
        }

        groups[section].items.push({
            icon: page.icon,
            name: page.name,
            path: page.path
        });
    });

    return groups;
});


const handleLogout = async () => {
    try {
        const auth = window.auth;
        const { signOut } = window.__auth_utils || {};
        if (!auth || !signOut) return;
        await signOut(auth);
        router.push('/');
    } catch (error) {
        console.error("Erreur de déconnexion:", error);
    }
};

const handleSidebarClick = () => {
    if (props.isMobileMode) {
        emit('close-mobile-sidebar');
    }
};

// Fonction getImgUrl supprimée car non nécessaire suite à l'importation statique
</script>

<style scoped>
.sidebar-container {
    width: var(--sidebar-width, 240px);
    min-width: var(--sidebar-width, 240px);
    height: 100%;
    background-color: var(--bg-secondary);
    color: var(--text-primary);
    display: flex;
    flex-direction: column;
    padding: 12px 0 0 8px;
    border-right: 1px solid var(--border-color);
    user-select: none;
    transition: none;
}

.sidebar-container.is-floating {
    position: absolute;
    left: var(--floating-offset-horizontal); /* MODIFIÉ */
    top: var(--floating-offset-vertical); /* MODIFIÉ */
    bottom: var(--floating-offset-vertical); /* MODIFIÉ */
    height: auto;
    width: var(--sidebar-width, 240px);
    min-width: var(--sidebar-width, 240px);
    max-height: calc(100vh - 2 * var(--floating-offset-vertical)); /* MODIFIÉ */
    z-index: 40;
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.6);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    overflow: hidden;
}

.sidebar-container.is-floating.is-mobile-mode {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    width: 80vw;
    height: 100vh;
    max-height: 100vh;
    border-radius: 0;
    box-shadow: 5px 0 15px rgba(0, 0, 0, 0.5);
    z-index: 9000;
    transition: transform 0.3s ease-out;
}


.sidebar-header {
    display: flex;
    align-items: center;
    padding: 4px 8px;
    margin-bottom: 8px;
    cursor: pointer;
}

.workspace-logo {
    width: 20px;
    height: 20px;
    object-fit: contain;
    margin-right: 8px;
    /* Applique le même filtre que les icônes de la barre latérale si le logo est noir */
    filter: invert(100%) sepia(100%) saturate(0%) brightness(150%) hue-rotate(0deg);
}

.mobile-close-button {
    background: none;
    border: none;
    color: var(--text-secondary);
    font-size: 24px;
    margin-left: auto;
    cursor: pointer;
    line-height: 1;
    padding: 0 4px;
}

.workspace-name {
    flex-grow: 1;
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.sidebar-tools, .sidebar-section, .applications-section, .admin-section-container {
    padding-right: 8px;
    padding-left: 4px;
}

.sidebar-section {
    padding-bottom: 8px;
    margin-bottom: 8px;
}

.section-title {
    font-size: 12px;
    color: var(--text-secondary);
    padding: 4px 8px;
    margin-top: 4px;
}

.section-title.admin-title,
.section-title.section-toggle-title {
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-right: 12px;
    font-size: 14px;
    color: var(--text-primary);
    margin-bottom: 4px;
}

.section-title.admin-title:hover,
.section-title.section-toggle-title:hover {
    background-color: rgba(255, 255, 255, 0.05);
    border-radius: 4px;
}

.sidebar-section:not(:first-of-type) {
    border-top: 1px solid var(--border-color);
    padding-top: 8px;
}

.admin-section-container {
    padding-bottom: 0;
    margin-bottom: auto;
}


.admin-links {
    overflow: hidden;
}

.chevron {
    font-size: 10px;
    transition: transform 0.2s;
}

.sidebar-footer {
    padding: 8px;
    border-top: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    font-size: 14px;
}

.user-icon {
    font-size: 18px;
    margin-right: 8px;
    cursor: pointer;
}

.user-info {
    flex-grow: 1;
    font-weight: 500;
    cursor: pointer;
}

.settings-icon {
    color: var(--text-secondary);
    font-size: 16px;
    cursor: pointer;
}
</style>