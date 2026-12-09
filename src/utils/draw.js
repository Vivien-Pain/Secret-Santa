/**
 * Génère les paires du Secret Santa sans aucune auto-attribution.
 * Utilise un mélange de Fisher-Yates suivi d'un décalage circulaire.
 * 
 * @param {string[]} participants - Liste des prénoms validés (min 3)
 * @returns {Array<{ giver: string, receiver: string, revealed: boolean }>}
 */
export function generateSecretSantaDraw(participants) {
    if (!Array.isArray(participants) || participants.length < 3) {
        throw new Error("Il faut au moins 3 participants pour lancer le tirage.");
    }

    // Copie et mélange aléatoire (Fisher-Yates)
    const shuffled = [...participants];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.map((giver, index) => {
        const receiver = shuffled[(index + 1) % shuffled.length];
        return {
            giver,
            receiver,
            revealed: false,
        };
    });
}