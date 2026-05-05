/**
 * @fileoverview Saison 2 - La balade
 * Fichier principal contenant les scripts de chaque épisode.
 */

import {
  validerEmail,
  validerMotDePasse,
  validerDateNaissance,
  obtenirJour,
  calculerMoyenne,
  afficherTableMultiplication,
  estPair
} from "./fonctions.js";

// ─────────────────────────────────────────────
// Episode 1 : Donne-moi ton adresse e-mail
// ─────────────────────────────────────────────

/**
 * Demande à l'utilisateur son adresse e-mail et valide le format.
 */
export function episode1() {
  const email = prompt("Entrez votre adresse e-mail :") ?? "";

  if (validerEmail(email)) {
    alert(`Adresse e-mail valide : ${email}`);
  } else {
    alert(`Erreur : "${email}" n'est pas une adresse e-mail valide.`);
  }
}

// ─────────────────────────────────────────────
// Episode 2 : Choisis un mot de passe
// ─────────────────────────────────────────────

/**
 * Demande à l'utilisateur un mot de passe et vérifie les critères de sécurité.
 */
export function episode2() {
  const motDePasse = prompt("Choisissez un mot de passe :") ?? "";
  const { valide, erreurs } = validerMotDePasse(motDePasse);

  if (valide) {
    alert("Mot de passe valide !");
  } else {
    alert("Mot de passe invalide :\n" + erreurs.join("\n"));
  }
}

// ─────────────────────────────────────────────
// Episode 3 : Au pluriel
// ─────────────────────────────────────────────

/**
 * Demande le nom et le nombre d'enfants de l'utilisateur,
 * puis affiche un résumé en accordant correctement le mot "enfant".
 */
export function episode3() {
  const nom = prompt("Quel est votre nom ?") ?? "";
  const nbEnfants = parseInt(prompt("Combien d'enfants avez-vous ?") ?? "0");

  let message;

  if (nbEnfants === 0) {
    message = `${nom}, vous n'avez pas d'enfant.`;
  } else if (nbEnfants === 1) {
    message = `${nom}, vous avez 1 enfant.`;
  } else {
    message = `${nom}, vous avez ${nbEnfants} enfants.`;
  }

  alert(message);
}

// ─────────────────────────────────────────────
// Episode 4 : Dis-moi, quand es-tu né ?
// ─────────────────────────────────────────────

/**
 * Demande la date de naissance de l'utilisateur
 * et vérifie qu'elle est au format JJ/MM/AAAA.
 */
export function episode4() {
  const date = prompt("Entrez votre date de naissance (JJ/MM/AAAA) :") ?? "";

  if (validerDateNaissance(date)) {
    alert(`Date de naissance valide : ${date}`);
  } else {
    alert(`Erreur : "${date}" n'est pas au format JJ/MM/AAAA.`);
  }
}

// ─────────────────────────────────────────────
// Episode 5 : Fiche de renseignement
// ─────────────────────────────────────────────

/**
 * Demande le nom, prénom et sexe de l'utilisateur,
 * stocke les informations dans un objet et lui ajoute un titre (M / Mme).
 */
export function episode5() {
  const nom    = prompt("Entrez votre nom :") ?? "";
  const prenom = prompt("Entrez votre prénom :") ?? "";
  const sexe   = (prompt("Entrez votre sexe (M / F) :") ?? "").toUpperCase();

  // Création de l'objet utilisateur
  const utilisateur = { nom, prenom, sexe };

  // Ajout de la propriété titre selon le sexe
  utilisateur.titre = sexe === "M" ? "M" : "Mme";

  // Affichage de l'objet en console
  console.log("Fiche de renseignement :", utilisateur);
}

// ─────────────────────────────────────────────
// Episode 6 : Quel jour sommes-nous ?
// ─────────────────────────────────────────────

/**
 * Demande un numéro de jour (1 à 7) et affiche le jour correspondant.
 */
export function episode6() {
  const numero = parseInt(prompt("Entrez le numéro d'un jour (1 = Lundi, ..., 7 = Dimanche) :") ?? "0");
  const jour = obtenirJour(numero);

  if (jour) {
    alert(`Le jour numéro ${numero} est : ${jour}`);
  } else {
    alert("Numéro invalide. Veuillez entrer un nombre entre 1 et 7.");
  }
}

// ─────────────────────────────────────────────
// Episode 7 : Admis ou recalé
// ─────────────────────────────────────────────

/**
 * Demande à l'utilisateur ses notes en mathématiques (saisie répétée)
 * et affiche la moyenne calculée.
 */
export function episode7() {
  const notes = [];
  let continuer = true;

  // Saisie des notes jusqu'à ce que l'utilisateur arrête
  while (continuer) {
    const entree = prompt("Entrez une note en Mathématiques (ou laissez vide pour terminer) :");

    if (entree === null || entree.trim() === "") {
      continuer = false;
    } else {
      const note = parseFloat(entree);
      if (!isNaN(note) && note >= 0 && note <= 20) {
        notes.push(note);
      } else {
        alert("Note invalide. Veuillez entrer un nombre entre 0 et 20.");
      }
    }
  }

  if (notes.length === 0) {
    alert("Aucune note saisie.");
  } else {
    const moyenne = calculerMoyenne(notes);
    alert(`Votre moyenne en Mathématiques est : ${moyenne}/20`);
  }
}

// ─────────────────────────────────────────────
// Episode 8 : Proclamation
// ─────────────────────────────────────────────

/**
 * Demande les noms et moyennes des élèves d'une classe (nombre inconnu)
 * et affiche le premier de la classe.
 */
export function episode8() {
  const eleves = [];
  let continuer = true;

  // Saisie des élèves jusqu'à ce que l'utilisateur arrête
  while (continuer) {
    const nom = prompt("Nom de l'élève (ou laissez vide pour terminer) :");

    if (nom === null || nom.trim() === "") {
      continuer = false;
    } else {
      const moyenneEntree = prompt(`Moyenne de ${nom} :`);
      const moyenne = parseFloat(moyenneEntree ?? "0");
      eleves.push({ nom, moyenne });
    }
  }

  if (eleves.length === 0) {
    alert("Aucun élève saisi.");
    return;
  }

  // Recherche du premier de la classe (moyenne la plus haute)
  let premier = eleves[0];
  for (let i = 1; i < eleves.length; i++) {
    if (eleves[i].moyenne > premier.moyenne) {
      premier = eleves[i];
    }
  }

  alert(`Premier de la classe : ${premier.nom} avec une moyenne de ${premier.moyenne}/20`);
}

// ─────────────────────────────────────────────
// Episode 9 : A table !
// ─────────────────────────────────────────────

/**
 * Demande un nombre et affiche sa table de multiplication en console.
 */
export function episode9() {
  const nombre = parseInt(prompt("Entrez un nombre pour afficher sa table de multiplication :") ?? "0");
  afficherTableMultiplication(nombre);
}

// ─────────────────────────────────────────────
// Episode 10 : Pair ou impair ?
// ─────────────────────────────────────────────

/**
 * Demande un nombre et affiche s'il est pair ou impair.
 */
export function episode10() {
  const nombre = parseInt(prompt("Entrez un nombre :") ?? "0");
  const resultat = estPair(nombre) ? "pair" : "impair";
  alert(`Le nombre ${nombre} est ${resultat}.`);
}

// ─────────────────────────────────────────────
// Episode 11 : Le Boss
// ─────────────────────────────────────────────

/**
 * Regroupe les épisodes 1, 2, 4, 6 et 7
 * sous forme de fonctions importées depuis fonctions.js.
 */
export function episode11() {
  // --- Boss Ep.1 : Validation e-mail ---
  const email = prompt("[Boss Ep.1] Entrez votre adresse e-mail :") ?? "";
  if (validerEmail(email)) {
    alert(`E-mail valide : ${email}`);
  } else {
    alert(`Erreur : "${email}" n'est pas une adresse e-mail valide.`);
  }

  // --- Boss Ep.2 : Validation mot de passe ---
  const motDePasse = prompt("[Boss Ep.2] Choisissez un mot de passe :") ?? "";
  const { valide, erreurs } = validerMotDePasse(motDePasse);
  if (valide) {
    alert("Mot de passe valide !");
  } else {
    alert("Mot de passe invalide :\n" + erreurs.join("\n"));
  }

  // --- Boss Ep.4 : Validation date de naissance ---
  const date = prompt("[Boss Ep.4] Entrez votre date de naissance (JJ/MM/AAAA) :") ?? "";
  if (validerDateNaissance(date)) {
    alert(`Date de naissance valide : ${date}`);
  } else {
    alert(`Erreur : "${date}" n'est pas au format JJ/MM/AAAA.`);
  }

  // --- Boss Ep.6 : Jour de la semaine ---
  const numero = parseInt(prompt("[Boss Ep.6] Entrez le numéro d'un jour (1 à 7) :") ?? "0");
  const jour = obtenirJour(numero);
  if (jour) {
    alert(`Le jour numéro ${numero} est : ${jour}`);
  } else {
    alert("Numéro invalide. Veuillez entrer un nombre entre 1 et 7.");
  }

  // --- Boss Ep.7 : Moyenne depuis un tableau de notes ---
  const notes = [];
  let continuer = true;
  while (continuer) {
    const entree = prompt("[Boss Ep.7] Entrez une note (ou laissez vide pour terminer) :");
    if (entree === null || entree.trim() === "") {
      continuer = false;
    } else {
      const note = parseFloat(entree);
      if (!isNaN(note) && note >= 0 && note <= 20) {
        notes.push(note);
      } else {
        alert("Note invalide. Veuillez entrer un nombre entre 0 et 20.");
      }
    }
  }
  if (notes.length === 0) {
    alert("Aucune note saisie.");
  } else {
    const moyenne = calculerMoyenne(notes);
    alert(`Moyenne calculée : ${moyenne}/20`);
  }
}