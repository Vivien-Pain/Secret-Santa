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
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col justify-end lg:justify-center py-6 lg:py-8 px-4 sm:px-8 max-w-lg lg:ml-auto lg:mr-14"
        >
            <div className="hogwarts-parchment p-6 sm:p-8 flex flex-col justify-between max-h-[70vh] lg:max-h-[88vh]">
                {/* En-tête */}
                <div className="flex items-start justify-between gap-4 border-b-2 border-[#6e4722]/40 pb-3">
                    <div>
                        <p className="font-crest text-[10px] font-bold uppercase tracking-[0.22em] text-[#7f1d1d]">
                            {revealedCount} / {pairs.length} parchemins ouverts
                        </p>
                        <h2 className="font-gothic text-3xl sm:text-4xl text-[#1f1106] mt-0.5">
                            Le Tirage
                        </h2>
                    </div>

                    <button
                        onClick={onResetAll}
                        title="Nouveau tirage"
                        className="p-2 border border-[#6e4722]/50 hover:bg-[#5c3818]/15 text-[#3d230d] transition-colors cursor-pointer"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>

                {/* Zone centrale */}
                <div className="my-4 overflow-y-auto pr-1">
                    <AnimatePresence mode="wait">
                        {!selectedPair ? (
                            <motion.div
                                key="list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-2.5"
                            >
                                <p className="font-ink italic text-lg text-[#4a2e14] mb-3">
                                    {allRevealed
                                        ? 'Chaque sorcier a pris connaissance de son destinataire.'
                                        : 'Passez le parchemin à la personne concernée :'}
                                </p>

                                {pairs.map((pair) => (
                                    <motion.button
                                        key={pair.giver}
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.99 }}
                                        onClick={() => handleSelectPlayer(pair)}
                                        className={`w-full px-4 py-3 border text-left flex items-center justify-between transition-all cursor-pointer ${pair.revealed
                                                ? 'bg-[#cbb389]/45 border-[#6e4722]/25 text-[#6e5034]'
                                                : 'bg-[#efe1c4]/85 border-[#6e4722]/60 hover:border-[#7f1d1d] hover:bg-[#f7ebd2] text-[#1f1106] shadow-sm'
                                            }`}
                                    >
                                        <div>
                                            <span className="font-ink text-xl sm:text-2xl block leading-none font-semibold">
                                                {pair.giver}
                                            </span>
                                            <span className="font-crest text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c3818] mt-1.5 block">
                                                {pair.revealed ? 'Déjà consulté' : 'Sceau intact'}
                                            </span>
                                        </div>

                                        {pair.revealed ? (
                                            <span className="font-crest text-[11px] font-bold uppercase tracking-[0.15em] text-[#5c3818]/70">
                                                Ouvert
                                            </span>
                                        ) : (
                                            <span className="w-8 h-8 rounded-full wax-seal flex items-center justify-center font-crest text-xs font-bold text-[#f5ebd6]">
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
                                    <div className="space-y-5 py-3">
                                        <div className="w-14 h-14 mx-auto rounded-full wax-seal flex items-center justify-center font-crest text-xl font-bold text-[#f5ebd6]">
                                            {selectedPair.giver.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="space-y-1.5">
                                            <p className="font-crest text-[10px] font-bold uppercase tracking-[0.25em] text-[#7f1d1d]">
                                                Regard indiscret interdit
                                            </p>
                                            <h3 className="font-gothic text-3xl sm:text-4xl text-[#1f1106]">
                                                Parchemin de {selectedPair.giver}
                                            </h3>
                                            <p className="font-ink italic text-lg text-[#4a2e14] max-w-xs mx-auto">
                                                Assurez-vous d’être seul devant l’écran avant de briser le sceau de cire.
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-2.5 pt-2">
                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={handleTriggerGoblet}
                                                className="w-full py-3.5 px-6 bg-[#7f1d1d] hover:bg-[#991b1b] border border-[#3d1f0a] text-[#f5ebd6] font-crest text-xs font-bold uppercase tracking-[0.2em] shadow-md cursor-pointer transition-colors"
                                            >
                                                Briser le sceau
                                            </motion.button>

                                            <button
                                                onClick={() => setSelectedPair(null)}
                                                className="py-2 font-crest text-[11px] font-bold uppercase tracking-[0.18em] text-[#5c3818] hover:text-[#1f1106] cursor-pointer"
                                            >
                                                Retour à la liste
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* NOM RÉVÉLÉ À L'ENCRE SUR LE PARCHEMIN */
                                    <div className="space-y-5 py-2">
                                        <p className="font-crest text-[10px] font-bold uppercase tracking-[0.24em] text-[#7f1d1d]">
                                            Verdict de la Coupe pour {selectedPair.giver}
                                        </p>

                                        <motion.div
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                                            className="py-7 px-5 border-2 border-double border-[#5c3818] bg-[#f4e8cf]/70"
                                        >
                                            <p className="font-ink italic text-xl text-[#4a2e14] mb-2">
                                                Tu devras offrir un présent à :
                                            </p>
                                            <p className="font-gothic text-4xl sm:text-5xl text-[#1a0d04] tracking-wide">
                                                {selectedPair.receiver}
                                            </p>
                                        </motion.div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handleFinishTurn}
                                            className="w-full py-3.5 px-6 bg-[#26160a] hover:bg-[#3b2210] text-[#f3e5c8] font-crest text-xs font-bold uppercase tracking-[0.2em] cursor-pointer transition-colors"
                                        >
                                            Refermer et passer au suivant
                                        </motion.button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Lien Pensine en bas du parchemin */}
                <div className="pt-3 border-t-2 border-[#6e4722]/40 flex justify-center">
                    <button
                        onClick={() => setShowPensieveWarning(true)}
                        className="inline-flex items-center gap-2 font-crest text-[11px] font-bold uppercase tracking-[0.18em] text-[#5c3818] hover:text-[#7f1d1d] transition-colors cursor-pointer"
                    >
                        <Eye className="w-3.5 h-3.5" />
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
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.94, y: 14 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.94, y: 14 }}
                            className="hogwarts-parchment max-w-md w-full p-7 text-center space-y-4"
                        >
                            <p className="font-crest text-[10px] font-bold uppercase tracking-[0.25em] text-[#7f1d1d]">
                                Attention aux spoilers
                            </p>
                            <h3 className="font-gothic text-3xl text-[#1f1106]">
                                Ouvrir la Pensine ?
                            </h3>
                            <p className="font-ink italic text-lg text-[#4a2e14]">
                                Tous les noms tirés apparaîtront en clair sur ce parchemin.
                            </p>
                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={() => setShowPensieveWarning(false)}
                                    className="flex-1 py-2.5 border border-[#5c3818] text-[#3d230d] font-crest text-[11px] font-bold uppercase tracking-[0.16em] cursor-pointer"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={() => {
                                        setShowPensieveWarning(false);
                                        setShowPensieveList(true);
                                    }}
                                    className="flex-1 py-2.5 bg-[#7f1d1d] text-[#f5ebd6] font-crest text-[11px] font-bold uppercase tracking-[0.16em] cursor-pointer"
                                >
                                    Afficher
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Modale 2 : Récapitulatif */}
            <AnimatePresence>
                {showPensieveList && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.94, y: 14 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.94, y: 14 }}
                            className="hogwarts-parchment max-w-md w-full p-7 space-y-4"
                        >
                            <div className="flex items-center justify-between border-b-2 border-[#6e4722]/40 pb-2">
                                <h3 className="font-gothic text-3xl text-[#1f1106]">
                                    La Pensine
                                </h3>
                                <button
                                    onClick={() => setShowPensieveList(false)}
                                    className="text-[#4a2e14] hover:text-[#1f1106] cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <ul className="divide-y divide-[#6e4722]/25 max-h-72 overflow-y-auto">
                                {pairs.map((p) => (
                                    <li
                                        key={p.giver}
                                        className="py-2.5 flex items-center justify-between font-ink text-xl"
                                    >
                                        <span className="text-[#1f1106] font-semibold">{p.giver}</span>
                                        <span className="italic text-base text-[#5c3818]">offre à</span>
                                        <span className="text-[#7f1d1d] font-bold">{p.receiver}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setShowPensieveList(false)}
                                className="w-full py-3 bg-[#26160a] text-[#f3e5c8] font-crest text-xs font-bold uppercase tracking-[0.2em] cursor-pointer"
                            >
                                Refermer
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}