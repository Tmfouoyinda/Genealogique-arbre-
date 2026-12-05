

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

export function formatDate(date: Date | null, precision: "exact" | "month" | "approximate" | "year" | null): string {
    if (!date || !precision) {
        return "Date inconnue";
    }

    const annee = date.getUTCFullYear();
    const mois = MOIS[date.getUTCMonth()];
    const jour = date.getUTCDate();

    switch  (precision) {
        case "exact":
            return `${jour} ${mois} ${annee}`;
        case "month":
            return `${mois} ${annee}`;
        case "year":
            return `${annee}`;
        case "approximate":
            return `vers ${annee}`;
        default:
            return "Date inconnue";
    }
}

export function formatStatus(gender: "male" | "female", isDeceased: boolean): string {
    if (gender === "male") {
        return isDeceased ? "Décédé" : "Vivant";
    } else {
        return isDeceased ? "Décédée" : "Vivante";
    }
}

export function formatDeath(gender: "male" | "female", date: Date | null, precision: "exact" | "month" | "approximate" | "year" | null): string {
    const mot = gender === "male" ? "Décédé" : "Décédée";
    return `${mot} ${formatDatePhrase(date, precision)}`;
}

// La date précédée du bon petit mot : « le 3 mars 1940 », « en 1940 », « vers 1940 ».
// Sert pour la naissance comme pour le décès.
export function formatDatePhrase(date: Date | null, precision: "exact" | "month" | "approximate" | "year" | null): string {
    if (!date || !precision) {
        return "à une date inconnue";
    }

    const texte = formatDate(date, precision);

    switch (precision) {
        case "exact":
            return `le ${texte}`;
        case "month":
        case "year":
            return `en ${texte}`;
        case "approximate":
            // formatDate écrit déjà « vers » : on ne le répète pas
            return texte;
    }
}

export function formatBorn(gender: "male" | "female", date: Date | null, precision: "exact" | "month" | "approximate" | "year" | null): string {
    const mot = gender === "male" ? "Né" : "Née";
    return `${mot} ${formatDatePhrase(date, precision)}`;
}

export function formatGeneration(level: number): string {
    switch (level) {
        case 1:
            return "Enfant";
        case 2:
            return "Petit-enfant";
        case 3:
            return "Arrière-petit-enfant";
        default:
            return `Descendant de ${level}ème génération`;
    }  
}

export function formatAncestor(level: number): string {
    switch (level) {
        case 1:
            return "Parent";
        case 2:
            return "Grand-parent";
        case 3:
            return "Arrière-grand-parent";
        default:
            return `Ancêtre de ${level}ème génération`;
    } 
}