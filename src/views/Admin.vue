<template>
    <div class="evoke-page-content admin-user-creator">
        <h1>👤 Gérer les utilisateurs</h1>
        <p v-if="!store.isAdmin" class="error-message">
            Accès refusé. Seuls les administrateurs peuvent gérer les comptes utilisateurs.
        </p>
        <div v-else class="admin-content-card">
            
            <h2>Créer un nouvel utilisateur</h2>
            <p class="subtext">
                Création directe via le SDK Web (plan Spark), avec écriture manuelle du rôle dans Firestore. 
                **ATTENTION: Cette méthode ne définit pas le Custom Claim et n'est pas la plus sécurisée.**
            </p>

            <form @submit.prevent="handleCreateUser">
                <input 
                    v-model="email" 
                    type="email" 
                    placeholder="Email du nouvel utilisateur" 
                    required 
                    class="auth-form-input"
                />
                <input 
                    v-model="password" 
                    type="password" 
                    placeholder="Mot de passe (min 6 caractères)" 
                    required 
                    class="auth-form-input"
                />
                
                <select v-model="roleToCreate" class="auth-form-input">
                    <option value="standard">Standard</option>
                    <option value="admin">Admin</option>
                    <option value="guest">Guest</option>
                </select>
                
                <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
                <p v-if="successMessage" class="info-message">{{ successMessage }}</p>

                <button type="submit" :disabled="isLoading" class="auth-form-button">
                    {{ isLoading ? 'Création...' : `Créer un compte ${roleToCreate.toUpperCase()}` }}
                </button>
            </form>
            
            <hr style="margin: 25px 0; border-color: var(--border-color);" />

            <h2>Réinitialiser le mot de passe d'un autre utilisateur</h2>
            <p class="subtext">
                Sur le plan Spark, l'Admin ne peut pas changer le MdP directement. Un e-mail de réinitialisation est envoyé à l'utilisateur.
            </p>
            
            <form @submit.prevent="handleSendPasswordReset">
                <input 
                    v-model="targetEmail" 
                    type="email" 
                    placeholder="Email de l'utilisateur à réinitialiser" 
                    required 
                    class="auth-form-input"
                />
                <button type="submit" :disabled="isSendingResetEmail" class="auth-form-button" style="background-color: #e67e22;">
                    {{ isSendingResetEmail ? 'Envoi...' : "Envoyer l'e-mail de réinitialisation" }}
                </button>
            </form>
            <p v-if="resetEmailError" class="error-message">{{ resetEmailError }}</p>
            <p v-if="resetEmailSuccess" class="info-message">{{ resetEmailSuccess }}</p>


            <hr style="margin: 25px 0; border-color: var(--border-color);" />

            <h2>Changer mon propre mot de passe</h2>
            <p class="subtext">
                Utilise le SDK Web pour mettre à jour votre compte Admin.
            </p>
            
            <form @submit.prevent="handleSelfPasswordChange">
                <input 
                    v-model="selfNewPassword" 
                    type="password" 
                    placeholder="Nouveau mot de passe (min 6 caractères)" 
                    required 
                    class="auth-form-input"
                />
                <button type="submit" :disabled="isChangingSelfPassword" class="auth-form-button" style="background-color: #3498db;">
                    {{ isChangingSelfPassword ? 'Modification...' : 'Changer mon mot de passe' }}
                </button>
            </form>
            <p v-if="selfPasswordChangeError" class="error-message">{{ selfPasswordChangeError }}</p>
            <p v-if="selfPasswordChangeSuccess" class="info-message">{{ selfPasswordChangeSuccess }}</p>


        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useSidebarStore } from '../stores/sidebar.js';

const store = useSidebarStore();

// Création d'utilisateur
const email = ref('');
const password = ref('');
const roleToCreate = ref('standard');
const errorMessage = ref('');
const successMessage = ref('');
const isLoading = ref(false);

// Réinitialisation MdP d'un autre utilisateur (Email)
const targetEmail = ref('');
const resetEmailError = ref('');
const resetEmailSuccess = ref('');
const isSendingResetEmail = ref(false);

// Changement de son propre mot de passe
const selfNewPassword = ref('');
const selfPasswordChangeError = ref('');
const selfPasswordChangeSuccess = ref('');
const isChangingSelfPassword = ref(false);

// --- UTILITAIRES FIREBASE ---

// 1. GESTION DE LA CRÉATION D'UTILISATEUR (PLAN SPARK)
const handleCreateUser = async () => {
    if (password.value.length < 6) {
        errorMessage.value = "Le mot de passe doit contenir au moins 6 caractères.";
        return;
    }
    
    isLoading.value = true;
    errorMessage.value = '';
    successMessage.value = '';

    const auth = window.auth;
    const db = window.db;
    const appId = window.appId;
    const { doc, setDoc } = window.__firestore_utils || {};
    const { createUserWithEmailAndPassword, signInWithEmailAndPassword } = window.__auth_utils || {};
    
    if (!auth || !db || !doc || !setDoc || !createUserWithEmailAndPassword || !signInWithEmailAndPassword) {
        errorMessage.value = "Erreur: Les utilitaires Firebase nécessaires ne sont pas disponibles.";
        isLoading.value = false;
        return;
    }

    // Sauvegarde de l'utilisateur Admin actuel
    const adminUser = auth.currentUser;
    if (!adminUser) {
        errorMessage.value = "Erreur: L'Admin n'est pas connecté. Veuillez vous reconnecter.";
        isLoading.value = false;
        return;
    }
    
    // Sauvegarde des informations d'authentification de l'Admin
    const adminEmail = adminUser.email;
    const adminPasswordPlaceholder = 'placeholder_to_relogin'; // Nous n'avons pas le MdP de l'Admin en clair ici

    try {
        // 1. Créer le nouvel utilisateur
        const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value);
        const uid = userCredential.user.uid;

        // 2. Écrire le rôle dans Firestore AVEC l'ID du nouvel utilisateur
        const roleDocRef = doc(db, `artifacts/${appId}/users/${uid}/userProfile/profile`);
        await setDoc(roleDocRef, { 
            role: roleToCreate.value, 
            email: email.value, 
            createdAt: new Date().toISOString() 
        });

        // 3. Déconnecter l'utilisateur temporaire créé (important!)
        // Note: Cela pourrait déclencher un rechargement de l'App.vue ou une mise à jour de l'état
        await auth.signOut(auth); 

        // 4. L'Admin doit se reconnecter pour récupérer son statut
        // Penser à gérer la reconnexion de l'Admin après la création.
        // Cette étape est complexe car le MdP de l'Admin n'est pas stocké côté client.
        // Pour simplifier au maximum sur Spark: nous laissons l'utilisateur faire F5.

        successMessage.value = `Utilisateur ${email.value} créé avec succès. Rôle: ${roleToCreate.value}. Veuillez rafraîchir la page (F5) pour continuer en tant qu'Admin.`;
        
        email.value = '';
        password.value = '';
        roleToCreate.value = 'standard';
        
    } catch (e) {
        console.error("Erreur de création d'utilisateur:", e);
        // Erreur courante: auth/email-already-in-use
        errorMessage.value = "Erreur de création d'utilisateur: " + e.message;
    } finally {
        isLoading.value = false;
    }
};


// 2. GESTION DE L'ENVOI D'EMAIL DE RÉINITIALISATION DE MDP (PLAN SPARK)
const handleSendPasswordReset = async () => {
    if (!targetEmail.value) {
        resetEmailError.value = "Veuillez entrer l'email de l'utilisateur.";
        return;
    }
    
    isSendingResetEmail.value = true;
    resetEmailError.value = '';
    resetEmailSuccess.value = '';

    const auth = window.auth;
    const { sendPasswordResetEmail } = window.__auth_utils || {};
    
    if (!auth || !sendPasswordResetEmail) {
        resetEmailError.value = "Erreur: La fonction d'authentification n'est pas disponible.";
        isSendingResetEmail.value = false;
        return;
    }

    try {
        // Envoi de l'email de réinitialisation à l'utilisateur cible
        await sendPasswordResetEmail(auth, targetEmail.value);

        resetEmailSuccess.value = `Un e-mail de réinitialisation a été envoyé à ${targetEmail.value}.`;
        targetEmail.value = '';
        
    } catch (e) {
        console.error("Erreur d'envoi d'email de réinitialisation:", e);
        // Erreur courante: auth/user-not-found
        resetEmailError.value = "Erreur: " + e.message;
    } finally {
        isSendingResetEmail.value = false;
    }
};

// 3. GESTION DU CHANGEMENT DE SON PROPRE MOT DE PASSE (Côté Client)
const handleSelfPasswordChange = async () => {
    if (selfNewPassword.value.length < 6) {
        selfPasswordChangeError.value = "Le nouveau mot de passe doit contenir au moins 6 caractères.";
        return;
    }
    
    isChangingSelfPassword.value = true;
    selfPasswordChangeError.value = '';
    selfPasswordChangeSuccess.value = '';

    try {
        const auth = window.auth;
        const user = auth.currentUser;

        if (!user || !user.updatePassword) { // updatePassword est une méthode de l'objet User
            selfPasswordChangeError.value = "Utilisateur non connecté ou fonction Auth indisponible.";
            isChangingSelfPassword.value = false;
            return;
        }
        
        await user.updatePassword(selfNewPassword.value);
        
        selfPasswordChangeSuccess.value = "Votre mot de passe a été mis à jour avec succès.";
        selfNewPassword.value = '';

    } catch (e) {
        console.error("Erreur de changement de mot de passe personnel:", e);
        if (e.code === 'auth/requires-recent-login') {
            selfPasswordChangeError.value = "Action nécessitant une réauthentification. Veuillez vous déconnecter et vous reconnecter.";
        } else {
            selfPasswordChangeError.value = "Erreur: " + e.message;
        }
    } finally {
        isChangingSelfPassword.value = false;
    }
};
</script>

<style scoped>
/* (Les styles restent les mêmes) */
.admin-user-creator {
    padding: 48px 96px;
    max-width: 900px;
    margin: 0 auto;
}
.admin-content-card {
    background-color: var(--bg-secondary);
    padding: 30px;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    max-width: 500px;
    margin-top: 20px;
}
h1 {
    font-size: 36px;
    margin-bottom: 20px;
}
h2 {
    font-size: 24px;
    margin-bottom: 15px;
}
.subtext {
    color: var(--text-secondary);
    margin-bottom: 20px;
    font-size: 14px;
}
.auth-form-input {
    width: 100%;
    padding: 10px;
    margin-bottom: 15px;
    background-color: #333;
    border: 1px solid var(--border-color);
    border-radius: 4px;
    color: var(--text-primary);
    font-size: 16px;
    outline: none;
    transition: border-color 0.2s;
}
</style>