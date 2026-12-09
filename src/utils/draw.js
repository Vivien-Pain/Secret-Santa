/**
 * Algorithme de tirage Secret Santa garanti sans auto-attribution.
 * Utilise un mélange de Fisher-Yates suivi d'un décalage circulaire (cycle unique).
 * @param {string[]} participants - Liste des prénoms
 * @returns {Array<{giver: string, receiver: string, revealed: boolean}>}
 */
export function generateSecretSantaDraw(participants) {
    if (!Array.isArray(participants) || participants.length < 3) {
        throw new Error('Il faut au moins 3 participants pour lancer le tirage.');
    }

    const shuffled = [...participants];

    // Mélange aléatoire de Fisher-Yates
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Attribution circulaire : personne ne tombe sur soi-même et tout le monde est relié
    const pairs = shuffled.map((giver, index) => ({
        giver,
        receiver: shuffled[(index + 1) % shuffled.length],
        revealed: false,
    }));

    // On retente l'ordre d'affichage par ordre alphabétique ou d'inscription pour faciliter le Pass & Play
    return participants.map((name) =>
        pairs.find((pair) => pair.giver === name)
    );
}