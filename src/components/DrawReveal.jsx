import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Eye, X } from 'lucide-react';

export default function DrawReveal({
    pairs,
    onMarkRevealed,
    onResetAll,
    onFlameColorChange,
}) {
    const [selectedPair, setSelectedPair] = useState(null);
    const [revealStep, setRevealStep] = useState('confirm-person');
    const [showPensieveWarning, setShowPensieveWarning] = useState(false);
    const [showPensieveList, setShowPensieveList] = useState(false);

    const revealedCount = pairs.filter((p) => p.revealed).length;
    const allRevealed = revealedCount === pairs.length;

    const handleSelectPlayer = (pair) => {
        setSelectedPair(pair);
        setRevealStep('confirm-person');
        onFlameColorChange(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleTriggerGoblet = () => {
        onFlameColorChange(true);
        setRevealStep('revealed');
    };

    const handleFinishTurn = () => {
        if (selectedPair) {
            onMarkRevealed(selectedPair.giver);
        }
        onFlameColorChange(false);
        setSelectedPair(null);
        setRevealStep('confirm-person');
    };

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-dvh w-full flex flex-col justify-end lg:justify-center pt-[34vh] sm:pt-[38vh] lg:pt-10 pb-8 px-4 sm:px-8 max-w-xl mx-auto lg:ml-auto lg:mr-14"
        >
            <div className="hogwarts-parchment p-5 sm:p-8 flex flex-col gap-6">
                {/* En-tête */}
                <div className="flex items-start justify-between gap-4 border-b-2 border-parchment-border pb-3.5">
                    <div>
                        <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-wax">
                            {revealedCount} / {pairs.length} parchemins ouverts
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary mt-1">
                            Le Tirage
                        </h2>
                    </div>

                    <button
                        onClick={onResetAll}
                        title="Nouveau tirage"
                        aria-label="Recommencer un nouveau tirage"
                        className="p-2.5 border border-parchment-border-strong hover:bg-parchment-item text-ink-primary transition-colors cursor-pointer"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>

                {/* Zone centrale libre sans scroll interne */}
                <div>
                    <AnimatePresence mode="wait">
                        {!selectedPair ? (
                            <motion.div
                                key="list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-3"
                            >
                                <p className="font-ink text-base sm:text-lg text-ink-secondary mb-3">
                                    {allRevealed
                                        ? 'Chaque sorcier a pris connaissance de son destinataire.'
                                        : 'Passez l’appareil à la personne concernée :'}
                                </p>

                                {pairs.map((pair) => (
                                    <motion.button
                                        key={pair.giver}
                                        whileHover={{ x: 3 }}
                                        whileTap={{ scale: 0.99 }}
                                        onClick={() => handleSelectPlayer(pair)}
                                        className={`w-full px-4 py-3.5 border text-left flex items-center justify-between transition-all cursor-pointer ${pair.revealed
                                                ? 'bg-parchment-muted border-parchment-border text-ink-muted'
                                                : 'bg-parchment-item border-parchment-border-strong hover:border-wax hover:bg-parchment-item-hover text-ink-primary shadow-sm'
                                            }`}
                                    >
                                        <div>
                                            <span className="font-ink text-lg sm:text-xl block leading-snug font-semibold">
                                                {pair.giver}
                                            </span>
                                            <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-secondary mt-1 block">
                                                {pair.revealed ? 'Déjà consulté' : 'Sceau intact'}
                                            </span>
                                        </div>

                                        {pair.revealed ? (
                                            <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                                                Ouvert
                                            </span>
                                        ) : (
                                            <span className="w-9 h-9 rounded-full wax-seal flex items-center justify-center font-display text-sm font-bold text-wax-text shrink-0">
                                                {pair.giver.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </motion.button>
                                ))}
                            </motion.div>
                        ) : (
                            /* ÉCRAN ANTI-SPOILER & RÉVÉLATION */
                            <motion.div
                                key="stage"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="py-2 text-center"
                            >
                                {revealStep === 'confirm-person' ? (
                                    <div className="space-y-5 py-2">
                                        <div className="w-14 h-14 mx-auto rounded-full wax-seal flex items-center justify-center font-display text-xl font-bold text-wax-text">
                                            {selectedPair.giver.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="space-y-2">
                                            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-wax">
                                                Regard indiscret interdit
                                            </p>
                                            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
                                                Parchemin de {selectedPair.giver}
                                            </h3>
                                            <p className="font-ink text-base sm:text-lg text-ink-secondary max-w-sm mx-auto">
                                                Assurez-vous d’être seul devant l’écran avant de briser le sceau de cire.
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-3 pt-2">
                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={handleTriggerGoblet}
                                                className="w-full py-4 px-6 bg-wax hover:bg-wax-hover border border-parchment-border-strong text-wax-text font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em] shadow-md cursor-pointer transition-colors"
                                            >
                                                Briser le sceau
                                            </motion.button>

                                            <button
                                                onClick={() => setSelectedPair(null)}
                                                className="py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-ink-secondary hover:text-ink-primary cursor-pointer"
                                            >
                                                Retour à la liste
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-5 py-2">
                                        <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-wax">
                                            Verdict de la Coupe pour {selectedPair.giver}
                                        </p>

                                        <motion.div
                                            initial={{ scale: 0.94, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                                            className="py-7 px-5 border-2 border-double border-parchment-border-strong bg-parchment-item"
                                        >
                                            <p className="font-ink text-lg text-ink-secondary mb-2">
                                                Tu devras offrir un présent à :
                                            </p>
                                            <p className="font-display text-3xl sm:text-4xl font-bold text-ink-primary tracking-wide break-words">
                                                {selectedPair.receiver}
                                            </p>
                                        </motion.div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handleFinishTurn}
                                            className="w-full py-4 px-6 bg-umber hover:bg-umber-hover text-wax-text font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em] cursor-pointer transition-colors"
                                        >
                                            Refermer et passer au suivant
                                        </motion.button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Lien Pensine */}
                <div className="pt-4 border-t-2 border-parchment-border flex justify-center">
                    <button
                        onClick={() => setShowPensieveWarning(true)}
                        className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-ink-secondary hover:text-wax transition-colors cursor-pointer"
                    >
                        <Eye className="w-4 h-4" />
                        <span>Consulter la Pensine</span>
                    </button>
                </div>
            </div>

            {/* Modale 1 : Avertissement */}
            <AnimatePresence>
                {showPensieveWarning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-hall-overlay backdrop-blur-sm overflow-y-auto p-4 flex items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.94, y: 14 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.94, y: 14 }}
                            className="hogwarts-parchment max-w-md w-full p-6 sm:p-7 text-center space-y-4 my-auto"
                        >
                            <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-wax">
                                Attention aux spoilers
                            </p>
                            <h3 className="font-display text-2xl font-bold text-ink-primary">
                                Ouvrir la Pensine ?
                            </h3>
                            <p className="font-ink text-base sm:text-lg text-ink-secondary">
                                Tous les noms tirés apparaîtront en clair sur ce parchemin.
                            </p>
                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={() => setShowPensieveWarning(false)}
                                    className="flex-1 py-3 border border-parchment-border-strong text-ink-primary font-display text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={() => {
                                        setShowPensieveWarning(false);
                                        setShowPensieveList(true);
                                    }}
                                    className="flex-1 py-3 bg-wax hover:bg-wax-hover text-wax-text font-display text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
                                >
                                    Afficher
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Modale 2 : Récapitulatif sans barre de scroll interne */}
            <AnimatePresence>
                {showPensieveList && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-hall-overlay backdrop-blur-sm overflow-y-auto p-4 flex items-start sm:items-center justify-center"
                    >
                        <motion.div
                            initial={{ scale: 0.94, y: 14 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.94, y: 14 }}
                            className="hogwarts-parchment max-w-md w-full p-6 sm:p-7 space-y-4 my-6"
                        >
                            <div className="flex items-center justify-between border-b-2 border-parchment-border pb-3">
                                <h3 className="font-display text-2xl font-bold text-ink-primary">
                                    La Pensine
                                </h3>
                                <button
                                    onClick={() => setShowPensieveList(false)}
                                    aria-label="Fermer la Pensine"
                                    className="p-1 text-ink-secondary hover:text-ink-primary cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <ul className="divide-y divide-parchment-border">
                                {pairs.map((p) => (
                                    <li
                                        key={p.giver}
                                        className="py-3 flex items-center justify-between gap-2 font-ink text-base sm:text-lg"
                                    >
                                        <span className="text-ink-primary font-semibold">{p.giver}</span>
                                        <span className="italic text-sm text-ink-muted">offre à</span>
                                        <span className="text-wax font-bold">{p.receiver}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setShowPensieveList(false)}
                                className="w-full py-3.5 bg-umber hover:bg-umber-hover text-wax-text font-display text-xs font-bold uppercase tracking-[0.18em] cursor-pointer"
                            >
                                Refermer
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
}