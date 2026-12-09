import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    UserPlus,
    Trash2,
    Sparkles,
    AlertCircle,
    Users,
    ArrowLeft,
} from "lucide-react";

export default function ParticipantsForm({
    participants,
    setParticipants,
    onLaunchDraw,
    onBack,
}) {
    const [nameInput, setNameInput] = useState("");
    const [error, setError] = useState("");

    const handleAddParticipant = (e) => {
        e.preventDefault();
        const trimmed = nameInput.trim();

        if (!trimmed) {
            setError("Veuillez entrer un prénom avant d'ajouter.");
            return;
        }

        // Vérification des doublons insensible à la casse ("Lucas" === "lucas")
        const isDuplicate = participants.some(
            (p) => p.toLowerCase() === trimmed.toLowerCase()
        );

        if (isDuplicate) {
            setError(`"${trimmed}" est déjà dans la liste !`);
            return;
        }

        setParticipants([...participants, trimmed]);
        setNameInput("");
        setError("");
    };

    const handleRemoveParticipant = (nameToRemove) => {
        setParticipants(participants.filter((p) => p !== nameToRemove));
        if (error) setError("");
    };

    const canLaunch = participants.length >= 3;
    const remainingNeeded = 3 - participants.length;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-lg mx-auto px-4 py-4"
        >
            {/* En-tête de navigation */}
            <div className="flex items-center justify-between mb-6">
                <button
                    onClick={onBack}
                    className="inline-flex items-center gap-1.5 text-sm text-[#FDFBF7]/70 hover:text-[#F3D06B] transition-colors cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Accueil</span>
                </button>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#143D2D] border border-[#D4AF37]/30 text-xs font-semibold text-[#F3D06B]">
                    <Users className="w-3.5 h-3.5" />
                    <span>
                        {participants.length} participant{participants.length > 1 ? "s" : ""}
                    </span>
                </div>
            </div>

            {/* Carte principale */}
            <div className="bg-[#103325]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <h2 className="font-festive text-4xl font-bold text-center text-[#FDFBF7] mb-2">
                    Les Lutins Participants
                </h2>
                <p className="text-sm text-center text-[#FDFBF7]/70 mb-6">
                    Ajoutez au moins <strong className="text-[#F3D06B]">3 personnes</strong> pour lancer le tirage.
                </p>

                {/* Formulaire d'ajout */}
                <form onSubmit={handleAddParticipant} className="mb-4">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={nameInput}
                            onChange={(e) => {
                                setNameInput(e.target.value);
                                if (error) setError("");
                            }}
                            placeholder="Ex : Lucas, Emma, Thomas..."
                            aria-label="Prénom du participant"
                            className="flex-1 px-4 py-3.5 rounded-xl bg-[#0B251B] border border-[#D4AF37]/30 text-[#FDFBF7] placeholder:text-[#FDFBF7]/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                        />
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            className="px-5 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E2BE48] text-[#0B251B] font-bold inline-flex items-center gap-2 shadow-md cursor-pointer transition-colors"
                        >
                            <UserPlus className="w-5 h-5" />
                            <span className="hidden sm:inline">Ajouter</span>
                        </motion.button>
                    </div>

                    {/* Message d'erreur animé */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, y: -6 }}
                                animate={{ opacity: 1, height: "auto", y: 0 }}
                                exit={{ opacity: 0, height: 0, y: -6 }}
                                className="flex items-center gap-2 text-[#FF8A8A] text-sm mt-2.5 overflow-hidden"
                            >
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{error}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </form>

                {/* Liste dynamique des participants */}
                <div className="min-h-[160px] max-h-[280px] overflow-y-auto pr-1 space-y-2 mb-6">
                    {participants.length === 0 ? (
                        <div className="h-40 flex flex-col items-center justify-center text-center border-2 border-dashed border-[#D4AF37]/20 rounded-2xl p-4">
                            <p className="text-sm text-[#FDFBF7]/50">
                                La hotte est encore vide. Commencez par saisir un premier prénom ci-dessus.
                            </p>
                        </div>
                    ) : (
                        <ul className="space-y-2">
                            <AnimatePresence initial={false}>
                                {participants.map((person, index) => (
                                    <motion.li
                                        key={person}
                                        layout
                                        initial={{ opacity: 0, x: -24, scale: 0.95 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: 24, scale: 0.9 }}
                                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                                        className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#0B251B]/90 border border-[#D4AF37]/20 group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="w-6 h-6 rounded-full bg-[#C81D25]/30 border border-[#C81D25] text-xs font-bold flex items-center justify-center text-[#FDFBF7]">
                                                {index + 1}
                                            </span>
                                            <span className="font-medium text-[#FDFBF7]">{person}</span>
                                        </div>

                                        <motion.button
                                            type="button"
                                            whileHover={{ scale: 1.15 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => handleRemoveParticipant(person)}
                                            aria-label={`Supprimer ${person}`}
                                            className="p-1.5 rounded-lg text-[#FDFBF7]/50 hover:text-[#FF7A7A] hover:bg-[#C81D25]/20 transition-colors cursor-pointer"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </motion.button>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                    )}
                </div>

                {/* Bouton de lancement (bloqué si < 3) */}
                <motion.button
                    type="button"
                    disabled={!canLaunch}
                    whileHover={canLaunch ? { scale: 1.02 } : {}}
                    whileTap={canLaunch ? { scale: 0.98 } : {}}
                    onClick={onLaunchDraw}
                    className={`w-full py-4 px-6 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 transition-all ${canLaunch
                            ? "bg-gradient-to-r from-[#C81D25] to-[#A6141B] text-white shadow-xl shadow-[#C81D25]/30 border border-[#F3D06B]/40 cursor-pointer"
                            : "bg-[#0B251B]/60 text-[#FDFBF7]/40 border border-[#FDFBF7]/10 cursor-not-allowed"
                        }`}
                >
                    <Sparkles className="w-5 h-5" />
                    <span>
                        {canLaunch
                            ? "Lancer le tirage au sort"
                            : `Ajoutez encore ${remainingNeeded} participant${remainingNeeded > 1 ? "s" : ""
                            }`}
                    </span>
                </motion.button>
            </div>
        </motion.section>
    );
}