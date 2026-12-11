import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft } from 'lucide-react';
import { soundEngine } from '../utils/sound';

function HogwartsCrestStamp() {
    return (
        <svg
            viewBox="0 0 64 74"
            className="w-10 h-11 text-ink-muted mx-auto"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
        >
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
        /* pt-[34vh] sur mobile/tablette permet d'admirer la Grande Salle en haut avant de scroller */
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-dvh w-full flex flex-col justify-end lg:justify-center pt-[34vh] sm:pt-[38vh] lg:pt-10 pb-8 px-4 sm:px-8 max-w-xl mx-auto lg:ml-auto lg:mr-14"
        >
            <div className="hogwarts-parchment p-5 sm:p-8 flex flex-col gap-6">
                {/* En-tête */}
                <div>
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 text-ink-secondary hover:text-ink-primary font-display text-xs font-bold uppercase tracking-[0.16em] mb-4 cursor-pointer transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Grande Salle</span>
                    </button>

                    <div className="border-b-2 border-parchment-border pb-3.5 text-center">
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary tracking-wide">
                            Registre des Sorciers
                        </h2>
                        <p className="font-ink text-base text-ink-secondary mt-1.5">
                            Inscrivez au moins trois noms avant d’allumer la Coupe.
                        </p>
                    </div>

                    {/* Formulaire d'ajout */}
                    <motion.form
                        key={shakeKey}
                        animate={shakeKey > 0 ? { x: [-7, 7, -5, 5, -2, 2, 0] } : {}}
                        transition={{ duration: 0.38 }}
                        onSubmit={handleSubmit}
                        className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
                    >
                        <div className="flex-1">
                            <label
                                htmlFor="participant-input"
                                className="block font-display text-xs font-bold uppercase tracking-[0.16em] text-ink-secondary mb-1.5"
                            >
                                Nom du participant
                            </label>
                            <input
                                id="participant-input"
                                type="text"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    if (error) setError('');
                                }}
                                placeholder="Ex : Hermione Granger"
                                className="w-full px-3 py-2.5 bg-parchment-item border-b-2 border-parchment-border-strong focus:border-wax focus:outline-none font-ink text-lg sm:text-xl text-ink-primary placeholder:text-ink-muted/70 rounded-t-sm"
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="px-5 py-3 bg-wax hover:bg-wax-hover border border-parchment-border-strong text-wax-text font-display text-xs font-bold uppercase tracking-[0.16em] shadow-md cursor-pointer transition-colors"
                        >
                            Inscrire
                        </motion.button>
                    </motion.form>

                    {/* Message d'erreur */}
                    <AnimatePresence>
                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="mt-2.5 font-ink text-base text-wax font-semibold"
                            >
                                {error}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>

                {/* Liste complète sans scroll interne */}
                <div>
                    {participants.length === 0 ? (
                        <div className="py-6 text-center border border-dashed border-parchment-border rounded-sm">
                            <p className="font-ink italic text-base sm:text-lg text-ink-muted">
                                Le parchemin est encore vierge...
                            </p>
                        </div>
                    ) : (
                        <ul className="divide-y divide-parchment-border">
                            <AnimatePresence initial={false}>
                                {participants.map((person, index) => (
                                    <motion.li
                                        key={person}
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: 16 }}
                                        transition={{ duration: 0.22 }}
                                        className="flex items-center justify-between py-3 px-2 hover:bg-parchment-item/60 transition-colors"
                                    >
                                        <div className="flex items-baseline gap-3">
                                            <span className="font-display text-sm font-bold text-ink-muted">
                                                {index + 1}.
                                            </span>
                                            <span className="font-ink text-lg sm:text-xl font-medium text-ink-primary">
                                                {person}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => onRemoveParticipant(person)}
                                            aria-label={`Rayer ${person}`}
                                            className="p-2 text-ink-muted hover:text-wax transition-colors cursor-pointer"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                    )}
                </div>

                {/* Pied du parchemin */}
                <div className="pt-4 border-t-2 border-parchment-border space-y-4">
                    <motion.button
                        whileHover={canLaunch ? { scale: 1.01 } : {}}
                        whileTap={canLaunch ? { scale: 0.99 } : {}}
                        disabled={!canLaunch}
                        onClick={onLaunchDraw}
                        className={`w-full py-4 px-5 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em] border transition-all ${canLaunch
                                ? 'bg-umber hover:bg-umber-hover border-ink-primary text-wax-text shadow-lg cursor-pointer'
                                : 'bg-parchment-muted text-ink-muted border-parchment-border cursor-not-allowed'
                            }`}
                    >
                        {canLaunch
                            ? `Jeter les ${participants.length} noms dans la Coupe`
                            : `Encore ${3 - participants.length} nom${3 - participants.length > 1 ? 's' : ''} requis`}
                    </motion.button>

                    <HogwartsCrestStamp />
                </div>
            </div>
        </motion.section>
    );
}