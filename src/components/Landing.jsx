import { motion } from 'motion/react';

export default function Landing({ onStart, hasSavedSession, onResume }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="min-h-screen flex flex-col items-center justify-between py-12 px-6 text-center max-w-3xl mx-auto"
        >
            <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-[#c5a059]/80 text-[11px] font-display uppercase tracking-[0.35em]"
            >
                Poudlard • Noël • Pass & Play
            </motion.div>

            <div className="my-auto space-y-4">
                <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.7 }}
                    className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.1em] text-[#f4ebd9] uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]"
                >
                    La Coupe de Feu
                    <span className="block text-xl sm:text-3xl font-normal tracking-[0.28em] text-[#c5a059] mt-3">
                        Secret Santa
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                    className="font-editorial italic text-xl sm:text-2xl text-[#e2d9c8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                >
                    Avancez dans la Grande Salle et déposez votre nom dans les flammes.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="w-full max-w-xs space-y-3"
            >
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onStart}
                    className="w-full py-4 px-8 bg-[#120f0c]/90 hover:bg-[#c5a059] border border-[#c5a059] text-[#f4ebd9] hover:text-[#0c0a08] font-display font-bold text-xs uppercase tracking-[0.26em] backdrop-blur-md transition-all shadow-[0_12px_35px_rgba(0,0,0,0.85)] cursor-pointer"
                >
                    Avancer vers la Coupe
                </motion.button>

                {hasSavedSession && (
                    <button
                        onClick={onResume}
                        className="w-full py-3 px-6 bg-[#0c0a08]/80 hover:bg-[#1a1612] border border-[#c5a059]/35 text-[#c5a059] font-display text-[11px] uppercase tracking-[0.2em] backdrop-blur-md transition-colors cursor-pointer"
                    >
                        Reprendre le tirage
                    </button>
                )}
            </motion.div>
        </motion.div>
    );
}