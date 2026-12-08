/**
 * Grammaire d'animation du site.
 *
 * Une seule courbe pour tout ce qui entre, une seule pour tout ce qui sort, et
 * des durées nommées par RÔLE — pas par valeur. Une nouvelle animation pioche
 * ici ; si aucune durée ne convient, c'est le signe qu'il faut en discuter
 * plutôt que d'inventer une sixième valeur dans un coin.
 */

/** Expo-out : départ franc, arrivée amortie. Tout ce qui apparaît. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Accélération : ce qui s'en va doit partir vite, pas traîner. */
export const EASE_EXIT = [0.4, 0, 1, 1] as const;

export const DUR = {
  /** Retour d'interaction immédiat : survol, bascule, menu, aperçu qui disparaît. */
  micro: 0.25,
  /** Un élément en remplace un autre au même endroit (carrousel de mots). */
  swap: 0.45,
  /** LE geste par défaut : un élément qui entre à l'écran au scroll. */
  enter: 0.7,
  /** Réservé aux grandes pièces du hero, qui doivent s'installer. */
  slow: 1,
} as const;

/** Décalage entre deux éléments d'une même série : mots d'un titre, cartes d'une grille. */
export const STAGGER = 0.06;

/**
 * Versant CSS (classes Tailwind `duration-*`), pour les effets de survol qui
 * n'ont pas besoin de framer-motion. Deux vitesses seulement, et elles
 * correspondent à une vraie distinction :
 *   duration-300 → couleur, opacité, bordure : un retour immédiat.
 *   duration-500 → transformation, flou, filtre : un mouvement qui se voit.
 * Ne pas en introduire une troisième.
 */
