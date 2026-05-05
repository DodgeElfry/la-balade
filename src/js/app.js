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

export function demanderReponseValide(question, estValide, messageErreur) {
  while (true) {
    const reponse = prompt(question);

    if (reponse === null) return null;
    if (estValide(reponse)) return reponse;

    const message = typeof messageErreur === "function"
      ? messageErreur(reponse)
      : messageErreur;

    alert(message);
  }
}

function estNombre(valeur) {
  return valeur.trim() !== "" && !Number.isNaN(Number(valeur));
}

function estEntier(valeur) {
  return estNombre(valeur) && Number.isInteger(Number(valeur));
}

function estNote(valeur) {
  const note = Number(valeur);
  return estNombre(valeur) && note >= 0 && note <= 20;
}

// ─────────────────────────────────────────────
// Episode 1 : Donne-moi ton adresse e-mail
// ─────────────────────────────────────────────

/**
 * Demande à l'utilisateur son adresse e-mail et valide le format.
 */
export function episode1() {
  const email = demanderReponseValide(
    "Entrez votre adresse e-mail :",
    validerEmail,
    (valeur) => `Erreur : "${valeur}" n'est pas une adresse e-mail valide.`
  );

  if (email === null) return;

  alert(`Adresse e-mail valide : ${email}`);
}

// ─────────────────────────────────────────────
// Episode 2 : Choisis un mot de passe
// ─────────────────────────────────────────────

/**
 * Demande à l'utilisateur un mot de passe et vérifie les critères de sécurité.
 */
export function episode2() {
  const motDePasse = demanderReponseValide(
    "Choisissez un mot de passe :",
    (valeur) => validerMotDePasse(valeur).valide,
    (valeur) => "Mot de passe invalide :\n" + validerMotDePasse(valeur).erreurs.join("\n")
  );

  if (motDePasse === null) return;

  alert("Mot de passe valide !");
}

// ─────────────────────────────────────────────
// Episode 3 : Au pluriel
// ─────────────────────────────────────────────

/**
 * Demande le nom et le nombre d'enfants de l'utilisateur,
 * puis affiche un résumé en accordant correctement le mot "enfant".
 */
export function episode3() {
  const nom = prompt("Quel est votre nom ?");

  if (nom === null) return;

  const nbEnfantsEntree = demanderReponseValide(
    "Combien d'enfants avez-vous ?",
    (valeur) => estEntier(valeur) && Number(valeur) >= 0,
    "Erreur : veuillez entrer un nombre entier positif."
  );

  if (nbEnfantsEntree === null) return;

  const nbEnfants = Number(nbEnfantsEntree);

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
  const date = demanderReponseValide(
    "Entrez votre date de naissance (JJ/MM/AAAA) :",
    validerDateNaissance,
    (valeur) => `Erreur : "${valeur}" n'est pas au format JJ/MM/AAAA.`
  );

  if (date === null) return;

  alert(`Date de naissance valide : ${date}`);
}

// ─────────────────────────────────────────────
// Episode 5 : Fiche de renseignement
// ─────────────────────────────────────────────

/**
 * Demande le nom, prénom et sexe de l'utilisateur,
 * stocke les informations dans un objet et lui ajoute un titre (M / Mme).
 */
export function episode5() {
  const nom = prompt("Entrez votre nom :");

  if (nom === null) return;

  const prenom = prompt("Entrez votre prénom :");

  if (prenom === null) return;

  const sexeEntree = demanderReponseValide(
    "Entrez votre sexe (M / F) :",
    (valeur) => ["M", "F"].includes(valeur.toUpperCase()),
    "Erreur : veuillez entrer M ou F."
  );

  if (sexeEntree === null) return;

  const sexe = sexeEntree.toUpperCase();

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
  const numeroEntree = demanderReponseValide(
    "Entrez le numéro d'un jour (1 = Lundi, ..., 7 = Dimanche) :",
    (valeur) => estEntier(valeur) && obtenirJour(Number(valeur)) !== null,
    "Numéro invalide. Veuillez entrer un nombre entre 1 et 7."
  );

  if (numeroEntree === null) return;

  const numero = Number(numeroEntree);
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

    if (entree === null) {
      return;
    } else if (entree.trim() === "") {
      continuer = false;
    } else {
      const note = Number(entree);
      if (estNote(entree)) {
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

    if (nom === null) {
      return;
    } else if (nom.trim() === "") {
      continuer = false;
    } else {
      const moyenneEntree = demanderReponseValide(
        `Moyenne de ${nom} :`,
        estNote,
        "Moyenne invalide. Veuillez entrer un nombre entre 0 et 20."
      );

      if (moyenneEntree === null) return;

      const moyenne = Number(moyenneEntree);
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
  const nombreEntree = demanderReponseValide(
    "Entrez un nombre pour afficher sa table de multiplication :",
    estNombre,
    "Erreur : veuillez entrer un nombre valide."
  );

  if (nombreEntree === null) return;

  const nombre = Number(nombreEntree);
  afficherTableMultiplication(nombre);
}

// ─────────────────────────────────────────────
// Episode 10 : Pair ou impair ?
// ─────────────────────────────────────────────

/**
 * Demande un nombre et affiche s'il est pair ou impair.
 */
export function episode10() {
  const nombreEntree = demanderReponseValide(
    "Entrez un nombre entier :",
    estEntier,
    "Erreur : veuillez entrer un nombre entier valide."
  );

  if (nombreEntree === null) return;

  const nombre = Number(nombreEntree);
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
  const email = demanderReponseValide(
    "[Boss Ep.1] Entrez votre adresse e-mail :",
    validerEmail,
    (valeur) => `Erreur : "${valeur}" n'est pas une adresse e-mail valide.`
  );

  if (email === null) return;

  alert(`E-mail valide : ${email}`);

  // --- Boss Ep.2 : Validation mot de passe ---
  const motDePasse = demanderReponseValide(
    "[Boss Ep.2] Choisissez un mot de passe :",
    (valeur) => validerMotDePasse(valeur).valide,
    (valeur) => "Mot de passe invalide :\n" + validerMotDePasse(valeur).erreurs.join("\n")
  );

  if (motDePasse === null) return;

  alert("Mot de passe valide !");

  // --- Boss Ep.4 : Validation date de naissance ---
  const date = demanderReponseValide(
    "[Boss Ep.4] Entrez votre date de naissance (JJ/MM/AAAA) :",
    validerDateNaissance,
    (valeur) => `Erreur : "${valeur}" n'est pas au format JJ/MM/AAAA.`
  );

  if (date === null) return;

  alert(`Date de naissance valide : ${date}`);

  // --- Boss Ep.6 : Jour de la semaine ---
  const numeroEntree = demanderReponseValide(
    "[Boss Ep.6] Entrez le numéro d'un jour (1 à 7) :",
    (valeur) => estEntier(valeur) && obtenirJour(Number(valeur)) !== null,
    "Numéro invalide. Veuillez entrer un nombre entre 1 et 7."
  );

  if (numeroEntree === null) return;

  const numero = Number(numeroEntree);
  const jour = obtenirJour(numero);
  alert(`Le jour numéro ${numero} est : ${jour}`);

  // --- Boss Ep.7 : Moyenne depuis un tableau de notes ---
  const notes = [];
  let continuer = true;
  while (continuer) {
    const entree = prompt("[Boss Ep.7] Entrez une note (ou laissez vide pour terminer) :");
    if (entree === null) {
      return;
    } else if (entree.trim() === "") {
      continuer = false;
    } else {
      const note = Number(entree);
      if (estNote(entree)) {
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
