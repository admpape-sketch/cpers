import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  updateProfile, onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = (id) => document.getElementById(id);
const message = $("auth-message");
const forms = $("auth-forms");
const dashboard = $("member-dashboard");

function showMessage(text, success = false) {
  if (!message) return;
  message.textContent = text;
  message.classList.toggle("success", success);
}
function configIsReady() {
  return firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("REMPLACE_") &&
    firebaseConfig.projectId && !firebaseConfig.projectId.startsWith("REMPLACE_");
}
if (!configIsReady()) {
  showMessage("Pour activer les comptes membres, ajoute d’abord les clés de ton projet Firebase dans js/firebase-config.js. Consulte le fichier LISEZ-MOI.txt.");
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  $("register-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).trim();
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    try {
      showMessage("Création de votre compte en cours…");
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: name });
      // Le numéro de téléphone est conservé sur cet appareil pour préparer les contacts.
      localStorage.setItem("cpers_member_phone", phone);
      showMessage("Votre compte a été créé avec succès.", true);
      form.reset();
    } catch (error) {
      showMessage(friendlyError(error.code));
    }
  });

  $("login-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      showMessage("Connexion en cours…");
      await signInWithEmailAndPassword(auth, String(data.get("email")).trim(), String(data.get("password")));
      showMessage("Connexion réussie.", true);
    } catch (error) {
      showMessage(friendlyError(error.code));
    }
  });

  $("logout-button")?.addEventListener("click", async () => {
    await signOut(auth);
    showMessage("Vous êtes déconnecté.", true);
  });

  onAuthStateChanged(auth, user => {
    if (user) {
      forms.classList.add("hidden");
      dashboard.classList.remove("hidden");
      $("member-name").textContent = user.displayName || user.email || "membre";
      const text = `Bonjour CPERS, je suis ${user.displayName || "un membre"} (${user.email}). Je souhaite partager un sujet de prière.`;
      $("prayer-whatsapp").href = `https://wa.me/50934131572?text=${encodeURIComponent(text)}`;
    } else {
      forms.classList.remove("hidden");
      dashboard.classList.add("hidden");
    }
  });
}

function friendlyError(code) {
  const errors = {
    "auth/email-already-in-use": "Cette adresse courriel possède déjà un compte. Connectez-vous plutôt.",
    "auth/invalid-email": "L’adresse courriel n’est pas valide.",
    "auth/weak-password": "Le mot de passe doit contenir au moins 6 caractères.",
    "auth/invalid-credential": "Courriel ou mot de passe incorrect.",
    "auth/network-request-failed": "Problème de connexion Internet. Réessayez."
  };
  return errors[code] || "Une erreur est survenue. Vérifiez les informations et réessayez.";
}
