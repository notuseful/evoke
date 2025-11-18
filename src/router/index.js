import { createRouter, createWebHistory } from 'vue-router';
// Nouveaux noms de vues
import Accueil from '../views/Accueil.vue';
import Admin from '../views/Admin.vue';

// Import des vues RH (src/views/rh/)
import Pointage from '../views/rh/Pointage.vue';
import Suivie from '../views/rh/Suivie.vue';
import Remunerations from '../views/rh/Remunerations.vue';
import Primes from '../views/rh/Primes.vue';
import Absence from '../views/rh/Absence.vue';
import Conges from '../views/rh/Conges.vue';

// Import des vues Messagerie (src/views/messagerie/)
import Canal from '../views/messagerie/Canal.vue';
import MessagePrive from '../views/messagerie/MessagePrive.vue';

// Import des vues Production (src/views/production/)
import Agenda from '../views/production/Agenda.vue';
import Sheets from '../views/production/Sheets.vue';
import Vente from '../views/production/Vente.vue';
import Rappel from '../views/production/Rappel.vue';
import Note from '../views/production/Note.vue';

// Import des vues Formation (src/views/formation/)
import Guide from '../views/formation/Guide.vue';
import Docs from '../views/formation/Docs.vue';

// Import des vues Paramètres (src/views/parametres/)
import Notifications from '../views/parametres/Notifications.vue';
import Son from '../views/parametres/Son.vue';
import Theme from '../views/parametres/Theme.vue';


// =========================================================================
// 🌟 CORRECTION POUR LES IMAGES : Importation directe des assets
// L'importation directe permet à Vite de hacher et de livrer le chemin correct.
// =========================================================================

// 1. Import du Logo
import WORKSPACE_LOGO_PATH from '/src/assets/default/images/png/logo.png';

// 2. Import des Icônes de la Sidebar (SEULEMENT pour les ITEMS)
// Les imports pour les sections ont été retirés conformément à votre demande.
import AccueilIcon from '/src/assets/sidebar/images/png/accueil.png';
import PointageIcon from '/src/assets/sidebar/images/png/pointage.png';
import SuivieIcon from '/src/assets/sidebar/images/png/suivie.png';
import RemunerationsIcon from '/src/assets/sidebar/images/png/remunerations.png';
import PrimesIcon from '/src/assets/sidebar/images/png/primes.png';
import AbsenceIcon from '/src/assets/sidebar/images/png/absence.png';
import CongesIcon from '/src/assets/sidebar/images/png/conges.png';
import CanalIcon from '/src/assets/sidebar/images/png/canal.png';
import MessagePriveIcon from '/src/assets/sidebar/images/png/message-prive.png';
import AgendaIcon from '/src/assets/sidebar/images/png/agenda.png';
import SheetsIcon from '/src/assets/sidebar/images/png/sheets.png';
import VenteIcon from '/src/assets/sidebar/images/png/vente.png';
import RappelIcon from '/src/assets/sidebar/images/png/rappel.png';
import NoteIcon from '/src/assets/sidebar/images/png/note.png';
import GuideIcon from '/src/assets/sidebar/images/png/guide.png';
import DocsIcon from '/src/assets/sidebar/images/png/docs.png';
import NotificationsIcon from '/src/assets/sidebar/images/png/notifications.png';
import SonIcon from '/src/assets/sidebar/images/png/son.png';
import ThemeIcon from '/src/assets/sidebar/images/png/theme.png';
import GererUtilisateursIcon from '/src/assets/sidebar/images/png/gerer-les-utilisateurs.png';
// =========================================================================

const slugify = (text) => text
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .trim()
  .replace(/[^\w\s-]/g, '')
  .replace(/[\s_-]+/g, '-')
  .replace(/^-+|-+$/g, '');

const routes = [
  {
    path: '/',
    redirect: '/accueil',
    name: 'RootRedirect'
  },
  {
    path: '/accueil',
    name: 'Accueil',
    component: Accueil,
  },
  {
    path: '/gerer-les-utilisateurs',
    name: 'AdminUserCreator',
    component: Admin,
  },
  // --- Routes Ressources Humaines ---
  { path: '/pointage', name: 'Pointage', component: Pointage },
  { path: '/suivie', name: 'Suivie', component: Suivie },
  { path: '/remunerations', name: 'Remunerations', component: Remunerations },
  { path: '/primes', name: 'Primes', component: Primes },
  { path: '/absence', name: 'Absence', component: Absence },
  { path: '/conges', name: 'Conges', component: Conges },
  // --- Routes Messagerie ---
  { path: '/canal', name: 'Canal', component: Canal },
  { path: '/message-prive', name: 'MessagePrive', component: MessagePrive },
  // --- Routes Production ---
  { path: '/agenda', name: 'Agenda', component: Agenda },
  { path: '/sheets', name: 'Sheets', component: Sheets },
  { path: '/vente', name: 'Vente', component: Vente },
  { path: '/rappel', name: 'Rappel', component: Rappel },
  { path: '/note', name: 'Note', component: Note },
  // --- Routes Formation ---
  { path: '/guide', name: 'Guide', component: Guide },
  { path: '/docs', name: 'Docs', component: Docs },
  // --- Routes Parametres ---
  { path: '/notifications', name: 'Notifications', component: Notifications },
  { path: '/son', name: 'Son', component: Son },
  { path: '/theme', name: 'Theme', component: Theme },

  {
    path: '/:pathMatch(.*)*',
    redirect: '/accueil',
    name: 'NotFound'
  }
];

// Chemin de l'image du logo de l'espace de travail
export { WORKSPACE_LOGO_PATH };

// Map pour relier les slugs des pages aux imports d'icônes
const iconMap = {
    'accueil': AccueilIcon,
    'pointage': PointageIcon,
    'suivie': SuivieIcon,
    'remunerations': RemunerationsIcon,
    'primes': PrimesIcon,
    'absence': AbsenceIcon,
    'conges': CongesIcon,
    'canal': CanalIcon,
    'message-prive': MessagePriveIcon,
    'agenda': AgendaIcon,
    'sheets': SheetsIcon,
    'vente': VenteIcon,
    'rappel': RappelIcon,
    'note': NoteIcon,
    'guide': GuideIcon,
    'docs': DocsIcon,
    'notifications': NotificationsIcon,
    'son': SonIcon,
    'theme': ThemeIcon,
    'gerer-les-utilisateurs': GererUtilisateursIcon,
};

// Fonction utilitaire pour obtenir la référence de l'icône, retourne null si non trouvé
const getIconReference = (name) => {
    const slug = slugify(name);
    return iconMap[slug] || null;
}

export const pages = [
  // Section Standard (Accueil uniquement)
  { icon: getIconReference('Accueil'), name: 'Accueil', path: '/' + slugify('Accueil') },

  // Section Ressources Humaines
  { icon: null, name: 'Ressources Humaines', isSection: true }, // Icône: null
  { icon: getIconReference('Pointage'), name: 'Pointage', path: '/' + slugify('Pointage') },
  { icon: getIconReference('Suivie'), name: 'Suivie', path: '/' + slugify('Suivie') },
  { icon: getIconReference('Remunerations'), name: 'Rémunérations', path: '/' + slugify('Rémunérations') },
  { icon: getIconReference('Primes'), name: 'Primes', path: '/' + slugify('Primes') },
  { icon: getIconReference('Absence'), name: 'Absence', path: '/' + slugify('Absence') },
  { icon: getIconReference('Conges'), name: 'Congés', path: '/' + slugify('Congés') },

  // Section Messagerie
  { icon: null, name: 'Messagerie', isSection: true }, // Icône: null
  { icon: getIconReference('Canal'), name: 'Canal', path: '/' + slugify('Canal') },
  { icon: getIconReference('Message privé'), name: 'Message privé', path: '/' + slugify('Message privé') },

  // Section Production
  { icon: null, name: 'Production', isSection: true }, // Icône: null
  { icon: getIconReference('Agenda'), name: 'Agenda', path: '/' + slugify('Agenda') },
  { icon: getIconReference('Sheets'), name: 'Sheets', path: '/' + slugify('Sheets') },
  { icon: getIconReference('Vente'), name: 'Vente', path: '/' + slugify('Vente') },
  { icon: getIconReference('Rappel'), name: 'Rappel', path: '/' + slugify('Rappel') },
  { icon: getIconReference('Note'), name: 'Note', path: '/' + slugify('Note') },

  // Section Formation
  { icon: null, name: 'Formation', isSection: true }, // Icône: null
  { icon: getIconReference('Guide'), name: 'Guide', path: '/' + slugify('Guide') },
  { icon: getIconReference('Docs'), name: 'Docs', path: '/' + slugify('Docs') },

  // Section Paramètres
  { icon: null, name: 'Paramètres', isSection: true }, // Icône: null
  { icon: getIconReference('Notifications'), name: 'Notifications', path: '/' + slugify('Notifications') },
  { icon: getIconReference('Son'), name: 'Son', path: '/' + slugify('Son') },
  { icon: getIconReference('Theme'), name: 'Thème', path: '/' + slugify('Thème') },

  // Section Administration (AdminOnly)
  { icon: null, name: 'Administration', isSection: true, adminOnly: true }, // Icône: null
  { icon: getIconReference('Gerer les utilisateurs'), name: 'Gérer les utilisateurs', path: '/' + slugify('Gérer les utilisateurs'), adminOnly: true },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;