import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
    Gift,
    Eye,
    EyeOff,
    CheckCircle2,
    ShieldAlert,
    RotateCcw,
    Sparkles,
    X,
} from "lucide-react";
import GrinchSanta from "./GrinchSanta";

export default function DrawReveal({
    pairs,
    onMarkRevealed,
    onResetAll,
    onEditParticipants,
}) {
    const [selectedPair, setSelectedPair] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);
    const [justHidCard, setJustHidCard] = useState(false);
    const [showSpoilerWarning, setShowSpoilerWarning] = useState(false);
    const [showAdminRecap, setShowAdminRecap] = useState(false);

    // Calcul de l'humeur du Grinch-Santa
    const getGrinchMood = () => {
        if (selectedPair && isFlipped) return "peeking"; // Il dévoile le secret !
        if (selectedPair && !isFlipped) return "covering"; // Il attend sans regarder
        if (justHidCard) return "covering"; // Il vient de cacher ses yeux après un tour
        return "idle";
    };

    const handleOpenCard = (pair) => {
        setJustHidCard(false);
        setSelectedPair(pair);
        setIsFlipped(false);
    };

    const handleFlipReveal = () => {
        if (!isFlipped) {
            setIsFlipped(true);
            onMarkRevealed(selectedPair.giver);
            confetti({
                particleCount: 65,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#9EE83B", "#C81D25", "#D4AF37", "#FDFBF7"],
            });
        }
    };

    const handleCloseCard = () => {
        const wasRevealed = isFlipped;
        setIsFlipped(false);
        setTimeout(() => {
            setSelectedPair(null);
            if (wasRevealed) {
                setJustHidCard(true);
                setTimeout(() => setJustHidCard(false), 3200);
            }
        }, 150);
    };

    const revealedCount = pairs.filter((p) => p.revealed).length;
    const allRevealed = revealedCount === pairs.length;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-2xl mx-auto px-4 py-2"
        >
            {/* Barre supérieure */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <button
                    onClick={onEditParticipants}
                    className="inline-flex items-center gap-1.5 text-sm text-[#FDFBF7]/70 hover:text-[#9EE83B] transition-colors cursor-pointer"
                >
                    <RotateCcw className="w-4 h-4" />
                    <span>Modifier les participants</span>
                </button>

                <div className="px-3.5 py-1 rounded-full bg-[#143D2D] border border-[#D4AF37]/40 text-xs font-semibold text-[#F3D06B]">
                    Progression : {revealedCount} / {pairs.length} révélés
                </div>
            </div>

            {/* Mascotte Grinch-Santa en haut de la scène */}
            <div className="text-center mb-6">
                <GrinchSanta mood={getGrinchMood()} />

                <motion.div
                    key={justHidCard ? "hiding" : "normal"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2"
                >
                    <h2 className="font-festive text-4xl sm:text-5xl font-bold text-[#FDFBF7]">
                        {justHidCard
                            ? "Je ne regarde pas, promis !"
                            : allRevealed
                                ? "Tout le monde a sa cible !"
                                : "Qui ose s'approcher ?"}
                    </h2>
                    <p className="text-sm text-[#FDFBF7]/75 max-w-md mx-auto mt-1">
                        {justHidCard
                            ? "Passe l'appareil au prochain participant sans tricher..."
                            : allRevealed
                                ? "Mes lèvres sont scellées. Joyeux Noël (ou presque) !"
                                : "Touche uniquement ton prénom : je te dirai à qui offrir un cadeau."}
                    </p>
                </motion.div>
            </div>

            {/* Grille des participants */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {pairs.map((pair, idx) => (
                    <motion.button
                        key={pair.giver}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleOpenCard(pair)}
                        className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all cursor-pointer shadow-lg ${pair.revealed
                                ? "bg-[#143D2D]/50 border-[#9EE83B]/20 text-[#FDFBF7]/65"
                                : "bg-gradient-to-r from-[#143D2D] to-[#1A4D39] border-[#D4AF37]/50 text-[#FDFBF7] hover:border-[#9EE83B]"
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center ${pair.revealed
                                        ? "bg-[#0B251B] text-[#9EE83B]"
                                        : "bg-[#C81D25] text-white shadow-md"
                                    }`}
                            >
                                {pair.revealed ? (
                                    <CheckCircle2 className="w-5 h-5" />
                                ) : (
                                    <Gift className="w-5 h-5" />
                                )}
                            </div>
                            <div>
                                <p className="font-bold text-lg leading-tight">{pair.giver}</p>
                                <p className="text-xs text-[#F3D06B]/85">
                                    {pair.revealed ? "Déjà consulté (revoir)" : "Toucher pour découvrir"}
                                </p>
                            </div>
                        </div>

                        <Eye className="w-5 h-5 text-[#9EE83B]/80" />
                    </motion.button>
                ))}
            </div>

            {/* Bouton Vue Organisateur */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-[#D4AF37]/20">
                <button
                    onClick={() => setShowSpoilerWarning(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B251B] hover:bg-[#143D2D] border border-[#D4AF37]/30 text-sm text-[#FDFBF7]/80 hover:text-[#F3D06B] transition-colors cursor-pointer"
                >
                    <ShieldAlert className="w-4 h-4 text-[#D4AF37]" />
                    <span>Voir le récapitulatif complet</span>
                </button>

                <button
                    onClick={onResetAll}
                    className="text-xs text-[#FDFBF7]/50 hover:text-[#FF8A8A] underline underline-offset-4 cursor-pointer"
                >
                    Réinitialiser tout le tirage
                </button>
            </div>

            {/* MODALE DE RÉVÉLATION AVEC LE GRINCH-SANTA */}
            <AnimatePresence>
                {selectedPair && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="w-full max-w-sm flex flex-col items-center"
                        >
                            {/* Le Grinch réagit en direct au-dessus de la carte */}
                            <div className="-mb-6 z-20 scale-90">
                                <GrinchSanta mood={isFlipped ? "peeking" : "covering"} />
                            </div>

                            {/* Carte 3D */}
                            <div className="perspective-1000 w-full h-76 mb-5">
                                <motion.div
                                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                                    className="relative w-full h-full preserve-3d"
                                >
                                    {/* FACE AVANT : Le Grinch garde les yeux fermés */}
                                    <div
                                        onClick={handleFlipReveal}
                                        className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-[#C81D25] to-[#7F0913] border-2 border-[#D4AF37] p-6 pt-8 flex flex-col items-center justify-center text-center shadow-2xl cursor-pointer"
                                    >
                                        <p className="text-xs uppercase tracking-widest text-[#FFF248] font-bold mb-1">
                                            Chut... Je ferme les yeux !
                                        </p>
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            Es-tu bien {selectedPair.giver} ?
                                        </h3>
                                        <p className="text-sm text-white/85 mb-5">
                                            Vérifie que personne ne regarde l'écran autour de toi.
                                        </p>
                                        <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9EE83B] text-[#0B251B] font-extrabold text-sm shadow-lg">
                                            <Sparkles className="w-4 h-4" />
                                            Toucher pour dévoiler le nom
                                        </span>
                                    </div>

                                    {/* FACE ARRIÈRE : Le Grinch ouvre grand les yeux et donne le nom */}
                                    <div
                                        style={{ transform: "rotateY(180deg)" }}
                                        className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-[#143D2D] to-[#081C14] border-2 border-[#9EE83B] p-6 pt-8 flex flex-col items-center justify-center text-center shadow-2xl"
                                    >
                                        <p className="text-sm text-[#9EE83B] font-semibold mb-2">
                                            Héhéhé ! {selectedPair.giver}, ta cible secrète est :
                                        </p>
                                        <div className="my-3 px-6 py-4 rounded-2xl bg-[#0B251B] border-2 border-[#D4AF37] w-full shadow-inner">
                                            <p className="font-festive text-5xl font-bold text-[#FFF248] break-words">
                                                {selectedPair.receiver}
                                            </p>
                                        </div>
                                        <p className="text-xs text-[#FDFBF7]/75">
                                            Mémorise ce nom et cache-le vite avant de passer l'appareil !
                                        </p>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Bouton Cacher / Passer */}
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={handleCloseCard}
                                className="w-full py-3.5 px-6 rounded-2xl bg-[#D4AF37] hover:bg-[#E2BE48] text-[#0B251B] font-extrabold flex items-center justify-center gap-2 shadow-xl cursor-pointer"
                            >
                                <EyeOff className="w-5 h-5" />
                                <span>
                                    {isFlipped
                                        ? "Cacher et passer l'appareil"
                                        : "Annuler / Fermer"}
                                </span>
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* MODALE CONFIRMATION ORGANISATEUR */}
            <AnimatePresence>
                {showSpoilerWarning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            className="w-full max-w-md rounded-3xl bg-[#103325] border-2 border-[#C81D25] p-6 text-center shadow-2xl"
                        >
                            <div className="w-14 h-14 rounded-full bg-[#C81D25]/20 border border-[#C81D25] flex items-center justify-center mx-auto mb-4">
                                <ShieldAlert className="w-7 h-7 text-[#FF7A7A]" />
                            </div>
                            <h3 className="text-xl font-bold text-[#FDFBF7] mb-2">
                                Êtes-vous sûr ? Attention aux spoilers !
                            </h3>
                            <p className="text-sm text-[#FDFBF7]/75 mb-6">
                                Cet écran va révéler <strong>toutes les paires</strong> du Secret Santa en clair. À n'utiliser qu'en cas d'oubli d'un participant.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowSpoilerWarning(false)}
                                    className="flex-1 py-3 rounded-xl bg-[#0B251B] text-[#FDFBF7] font-semibold border border-[#FDFBF7]/20 cursor-pointer"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={() => {
                                        setShowSpoilerWarning(false);
                                        setShowAdminRecap(true);
                                    }}
                                    className="flex-1 py-3 rounded-xl bg-[#C81D25] hover:bg-[#D9232C] text-white font-bold cursor-pointer"
                                >
                                    Révéler tout
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* MODALE RÉCAPITULATIF ORGANISATEUR */}
            <AnimatePresence>
                {showAdminRecap && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            className="w-full max-w-md rounded-3xl bg-[#103325] border border-[#D4AF37]/50 p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-festive text-3xl font-bold text-[#F3D06B]">
                                    Récapitulatif Organisateur
                                </h3>
                                <button
                                    onClick={() => setShowAdminRecap(false)}
                                    className="p-1.5 rounded-lg bg-[#0B251B] text-[#FDFBF7]/70 hover:text-white cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <ul className="space-y-2 max-h-72 overflow-y-auto pr-1 mb-6">
                                {pairs.map((pair) => (
                                    <li
                                        key={pair.giver}
                                        className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0B251B] border border-[#D4AF37]/20 text-sm"
                                    >
                                        <span className="font-semibold text-[#FDFBF7]">
                                            {pair.giver}
                                        </span>
                                        <span className="text-[#9EE83B]">offre à ➔</span>
                                        <span className="font-bold text-[#FFF248]">
                                            {pair.receiver}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setShowAdminRecap(false)}
                                className="w-full py-3 rounded-xl bg-[#D4AF37] text-[#0B251B] font-bold cursor-pointer"
                            >
                                Fermer le récapitulatif
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
}