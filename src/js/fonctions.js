/**
 * @fileoverview Saison 2 - La balade
 * Fichier contenant toutes les fonctions réutilisables des épisodes.
 */

// ─────────────────────────────────────────────
// Episode 1 (Boss) : Validation d'adresse e-mail
// ─────────────────────────────────────────────

/**
 * Vérifie si une adresse e-mail est valide.
 * @param {string} email - L'adresse e-mail à vérifier.
 * @returns {boolean} true si l'adresse est valide, false sinon.
 */
export function validerEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// ─────────────────────────────────────────────
// Episode 2 (Boss) : Validation de mot de passe
// ─────────────────────────────────────────────

/**
 * Vérifie si un mot de passe respecte les critères de sécurité :
 * - 8 caractères minimum
 * - Au moins une majuscule
 * - Au moins un chiffre
 * @param {string} motDePasse - Le mot de passe à vérifier.
 * @returns {{ valide: boolean, erreurs: string[] }} Résultat avec liste d'erreurs éventuelles.
 */
export function validerMotDePasse(motDePasse) {
  const erreurs = [];

  if (motDePasse.length < 8) {
    erreurs.push("Le mot de passe doit contenir au moins 8 caractères.");
  }
  if (!/[A-Z]/.test(motDePasse)) {
    erreurs.push("Le mot de passe doit contenir au moins une majuscule.");
  }
  if (!/[0-9]/.test(motDePasse)) {
    erreurs.push("Le mot de passe doit contenir au moins un chiffre.");
  }

  return { valide: erreurs.length === 0, erreurs };
}

// ─────────────────────────────────────────────
// Episode 4 (Boss) : Validation de date JJ/MM/AAAA
// ─────────────────────────────────────────────

/**
 * Vérifie si une date est au format JJ/MM/AAAA.
 * @param {string} date - La date à vérifier.
 * @returns {boolean} true si le format est correct, false sinon.
 */
export function validerDateNaissance(date) {
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
  return regex.test(date);
}

// ─────────────────────────────────────────────
// Episode 6 (Boss) : Obtenir le jour de la semaine
// ─────────────────────────────────────────────

/**
 * Retourne le nom du jour correspondant à un numéro (1 = Lundi, ..., 7 = Dimanche).
 * @param {number} numero - Numéro du jour (1 à 7).
 * @returns {string|null} Le nom du jour ou null si le numéro est invalide.
 */
export function obtenirJour(numero) {
  const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const index = numero - 1;

  if (index < 0 || index >= jours.length) {
    return null;
  }
  return jours[index];
}

// ─────────────────────────────────────────────
// Episode 7 (Boss) : Calcul de moyenne
// ─────────────────────────────────────────────

/**
 * Calcule la moyenne d'un tableau de notes.
 * @param {number[]} notes - Tableau de notes (entre 0 et 20).
 * @returns {number} La moyenne arrondie à deux décimales.
 */
export function calculerMoyenne(notes) {
  if (notes.length === 0) return 0;
  const somme = notes.reduce((acc, note) => acc + note, 0);
  return Math.round((somme / notes.length) * 100) / 100;
}

// ─────────────────────────────────────────────
// Episode 9 : Table de multiplication
// ─────────────────────────────────────────────

/**
 * Affiche en console la table de multiplication d'un nombre jusqu'à 10.
 * @param {number} nombre - Le nombre dont on veut la table.
 * @returns {void}
 */
export function afficherTableMultiplication(nombre) {
  console.log(`--- Table de multiplication de ${nombre} ---`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${nombre} x ${i} = ${nombre * i}`);
  }
}

// ─────────────────────────────────────────────
// Episode 10 : Pair ou impair
// ─────────────────────────────────────────────

/**
 * Détermine si un nombre est pair.
 * @param {number} nombre - Le nombre à tester.
 * @returns {boolean} true si le nombre est pair, false s'il est impair.
 */
export function estPair(nombre) {
  return nombre % 2 === 0;
}
