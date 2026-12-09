import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft } from 'lucide-react';
import { soundEngine } from '../utils/sound';

// Blason minimaliste de Poudlard en SVG pour le bas du parchemin
function HogwartsCrestStamp() {
    return (
        <svg viewBox="0 0 64 74" className="w-11 h-12 text-[#4a2c11]/70 mx-auto" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 6 H56 V36 C56 54 32 68 32 68 C32 68 8 54 8 36 Z" />
            <path d="M32 6 V68 M8 34 H56" strokeWidth="1.5" />
            <text x="20" y="26" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif" fontWeight="bold" textAnchor="middle">G</text>
            <text x="44" y="26" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif" fontWeight="bold" textAnchor="middle">S</text>
            <text x="20" y="50" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif" fontWeight="bold" textAnchor="middle">P</text>
            <text x="44" y="50" fontSize="11" fill="currentColor" stroke="none" fontFamily="serif" fontWeight="bold" textAnchor="middle">S</text>
        </svg>
    );
}

export default function ParticipantsForm({
    participants,
    onAddParticipant,
    onRemoveParticipant,
    onLaunchDraw,
    onBack,
}) {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [shakeKey, setShakeKey] = useState(0);

    const triggerError = (msg) => {
        soundEngine.playReject();
        setError(msg);
        setShakeKey((prev) => prev + 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = name.trim();

        if (!trimmed) {
            triggerError('Inscrivez un nom sur le parchemin.');
            return;
        }

        const isDuplicate = participants.some(
            (p) => p.toLowerCase() === trimmed.toLowerCase()
        );

        if (isDuplicate) {
            triggerError(`« ${trimmed} » figure déjà sur la liste.`);
            return;
        }

        onAddParticipant(trimmed);
        setName('');
        setError('');
    };

    const canLaunch = participants.length >= 3;

    return (
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen flex flex-col justify-end lg:justify-center py-6 lg:py-8 px-4 sm:px-8 max-w-lg lg:ml-auto lg:mr-14"
        >
            <div className="hogwarts-parchment p-6 sm:p-8 flex flex-col justify-between max-h-[68vh] lg:max-h-[88vh] relative">
                {/* En-tête calligraphié */}
                <div>
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-1.5 text-[#5c3818] hover:text-[#1f1005] font-crest text-[11px] font-bold uppercase tracking-[0.18em] mb-4 cursor-pointer transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Grande Salle</span>
                    </button>

                    <div className="border-b-2 border-[#6e4722]/40 pb-3 text-center">
                        <h2 className="font-gothic text-3xl sm:text-4xl text-[#1f1106] tracking-wide">
                            Registre des Sorciers
                        </h2>
                        <p className="font-ink italic text-base sm:text-lg text-[#4a2e14] mt-1">
                            Inscrivez au moins trois noms avant d’allumer la Coupe.
                        </p>
                    </div>

                    {/* Ligne d'écriture à l'encre */}
                    <motion.form
                        key={shakeKey}
                        animate={shakeKey > 0 ? { x: [-7, 7, -5, 5, -2, 2, 0] } : {}}
                        transition={{ duration: 0.38 }}
                        onSubmit={handleSubmit}
                        className="mt-5 flex items-end gap-3"
                    >
                        <div className="flex-1">
                            <label className="block font-crest text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c3818] mb-1">
                                Nom du participant
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    if (error) setError('');
                                }}
                                placeholder="Ex : Hermione Granger..."
                                className="w-full px-2 py-2 bg-transparent border-b-2 border-dotted border-[#4a2c11] focus:border-solid focus:border-[#7f1d1d] focus:outline-none font-ink text-xl sm:text-2xl text-[#1a0e05] placeholder:text-[#7c5834]/60"
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            type="submit"
                            className="px-5 py-2.5 bg-[#7f1d1d] hover:bg-[#991b1b] border border-[#3d1f0a] text-[#f5ebd6] font-crest text-[11px] font-bold uppercase tracking-[0.18em] shadow-md cursor-pointer transition-colors"
                        >
                            Inscrire
                        </motion.button>
                    </motion.form>

                    {/* Message d'erreur à l'encre rouge */}
                    <AnimatePresence>
                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="mt-2.5 font-ink italic text-base text-[#8b1515] font-semibold"
                            >
                                {error}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>

                {/* Liste manuscrite sur le parchemin */}
                <div className="my-4 flex-1 overflow-y-auto pr-1">
                    {participants.length === 0 ? (
                        <div className="py-8 text-center">
                            <p className="font-ink italic text-lg text-[#5c3c1e]/80">
                                Le parchemin est encore vierge...
                            </p>
                        </div>
                    ) : (
                        <ul className="divide-y divide-[#6e4722]/25">
                            <AnimatePresence initial={false}>
                                {participants.map((person, index) => (
                                    <motion.li
                                        key={person}
                                        layout
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: 18 }}
                                        transition={{ duration: 0.25 }}
                                        className="flex items-center justify-between py-2.5 px-1 hover:bg-[#5c3818]/10 transition-colors"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="font-crest text-xs font-bold text-[#6e4722]">
                                                {index + 1}.
                                            </span>
                                            <span className="font-ink text-xl sm:text-2xl text-[#1c0f06]">
                                                {person}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => onRemoveParticipant(person)}
                                            aria-label={`Rayer ${person}`}
                                            className="p-1 text-[#6e4722] hover:text-[#8b1515] transition-colors cursor-pointer"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                    )}
                </div>

                {/* Pied du parchemin : Blason + Bouton */}
                <div className="pt-3 border-t-2 border-[#6e4722]/40 space-y-3">
                    <motion.button
                        whileHover={canLaunch ? { scale: 1.01 } : {}}
                        whileTap={canLaunch ? { scale: 0.99 } : {}}
                        disabled={!canLaunch}
                        onClick={onLaunchDraw}
                        className={`w-full py-3.5 px-6 font-crest text-xs font-bold uppercase tracking-[0.2em] border transition-all ${canLaunch
                                ? 'bg-[#26160a] hover:bg-[#3b2210] border-[#1a0e05] text-[#f3e5c8] shadow-lg cursor-pointer'
                                : 'bg-[#cbb389]/60 text-[#705030] border-[#8c663e]/40 cursor-not-allowed'
                            }`}
                    >
                        {canLaunch
                            ? `Jeter les ${participants.length} noms dans la Coupe`
                            : `Encore ${3 - participants.length} nom${3 - participants.length > 1 ? 's' : ''} requis`}
                    </motion.button>

                    <HogwartsCrestStamp />
                </div>
            </div>
        </motion.div>
    );
}