import { motion } from 'motion/react';

export default function Landing({ onStart, hasSavedSession, onResume }) {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            className="min-h-dvh flex flex-col items-center justify-between py-10 sm:py-14 px-5 sm:px-8 text-center max-w-2xl mx-auto"
        >
            {/* Sur-titre discret en haut */}
            <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-gold text-xs sm:text-sm font-display font-semibold uppercase tracking-[0.28em] text-hall-shadow"
            >
                Poudlard • Noël • Pass & Play
            </motion.p>

            {/* Titre principal positionné pour laisser voir la Coupe de Feu au centre */}
            <div className="my-auto py-8 space-y-4">
                <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.6 }}
                    className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.08em] text-gold-light uppercase text-hall-shadow leading-tight"
                >
                    La Coupe de Feu
                    <span className="block text-lg sm:text-2xl md:text-3xl font-semibold tracking-[0.22em] text-gold mt-2.5">
                        Secret Santa
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                    className="font-ink text-base sm:text-xl text-gold-light/95 max-w-md mx-auto leading-relaxed text-hall-shadow"
                >
                    Avancez dans la Grande Salle et déposez votre nom dans les flammes.
                </motion.p>
            </div>

            {/* Boutons d'action accessibles au pouce sur mobile */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="w-full max-w-sm space-y-3 pb-2"
            >
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onStart}
                    className="w-full py-4 px-6 hall-glass-btn hover:bg-gold text-gold-light hover:text-void font-display font-bold text-xs sm:text-sm uppercase tracking-[0.22em] shadow-xl cursor-pointer"
                >
                    Avancer vers la Coupe
                </motion.button>

                {hasSavedSession && (
                    <button
                        onClick={onResume}
                        className="w-full py-3.5 px-6 hall-glass-btn text-gold font-display font-semibold text-xs uppercase tracking-[0.18em] cursor-pointer"
                    >
                        Reprendre le tirage en cours
                    </button>
                )}
            </motion.div>
        </motion.section>
    );
}