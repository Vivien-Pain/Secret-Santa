import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, DoorOpen, RotateCcw, KeyRound } from "lucide-react";
import GrinchSanta from "./GrinchSanta";

export default function Landing({ onStart, hasSavedDraw, onResume }) {
    const [isEntering, setIsEntering] = useState(false);

    const handleEnterHouse = () => {
        setIsEntering(true);
        // Laisse le temps aux portes 3D de s'ouvrir et à la caméra d'entrer
        setTimeout(() => {
            onStart();
        }, 950);
    };

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.45 }}
            className="w-full max-w-2xl mx-auto px-4 py-4 flex flex-col items-center text-center"
        >
            {/* Titre au-dessus du chalet */}
            <motion.div
                animate={isEntering ? { opacity: 0, y: -30 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-6"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#143D2D]/90 border border-[#D4AF37]/50 text-[#F3D06B] text-xs sm:text-sm font-semibold mb-3 shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    <span>Le Chalet du Mont Crumpit • Pass & Play</span>
                </div>

                <h1 className="font-festive text-5xl sm:text-7xl font-bold tracking-wide text-[#FDFBF7] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    Le Secret <span className="text-[#9EE83B]">Grinch</span> Santa
                </h1>
            </motion.div>

            {/* SCÈNE 3D : FAÇADE DU CHALET & DOUBLE PORTE */}
            <motion.div
                animate={
                    isEntering
                        ? { scale: 2.4, y: 40, opacity: 0 }
                        : { scale: 1, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-md mx-auto perspective-1500"
            >
                {/* Toit enneigé triangulaire */}
                <div className="relative mx-auto w-[92%] h-14 bg-gradient-to-b from-[#FDFBF7] via-[#E2E8F0] to-[#94A3B8] rounded-t-[40px] shadow-xl border-b-4 border-[#3E2010] flex items-center justify-center z-20">
                    {/* Guirlande lumineuse sous le toit */}
                    <div className="flex items-center gap-4">
                        {["#EF4444", "#FACC15", "#22C55E", "#EF4444", "#FACC15", "#22C55E", "#EF4444"].map(
                            (color, idx) => (
                                <motion.span
                                    key={idx}
                                    animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
                                    transition={{
                                        duration: 1.4,
                                        repeat: Infinity,
                                        delay: idx * 0.2,
                                    }}
                                    style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}` }}
                                    className="w-3 h-3 rounded-full"
                                />
                            )
                        )}
                    </div>
                </div>

                {/* Encadrement en rondins de bois du chalet */}
                <div className="relative mx-auto w-[86%] h-80 sm:h-96 bg-[#2A150B] border-x-[14px] border-t-[14px] border-[#4A2613] rounded-t-2xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden">
                    {/* INTÉRIEUR DU CHALET (Visible quand les portes s'ouvrent) */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#F59E0B_0%,#B45309_45%,#1C0D06_100%)] flex flex-col items-center justify-center p-4">
                        <div className="scale-90">
                            <GrinchSanta mood="peeking" />
                        </div>
                        <p className="font-festive text-2xl text-[#FDFBF7] drop-shadow mt-1">
                            Bienvenue dans ma tanière...
                        </p>
                    </div>

                    {/* BATTANT GAUCHE 3D */}
                    <motion.div
                        initial={{ rotateY: 0 }}
                        animate={{ rotateY: isEntering ? -115 : 0 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: "left center" }}
                        className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#5C2E16] to-[#45210E] border-r-2 border-[#231006] preserve-3d z-10 flex flex-col justify-between p-3 shadow-2xl"
                    >
                        {/* Panneau sculpté haut */}
                        <div className="w-full h-28 rounded-lg border-2 border-[#34180A] bg-[#4E2612]/60 shadow-inner" />
                        {/* Poignée dorée */}
                        <div className="self-end my-auto mr-1 w-3 h-8 rounded-full bg-gradient-to-b from-[#FDE047] to-[#CA8A04] shadow-md border border-[#713F12]" />
                        {/* Panneau sculpté bas */}
                        <div className="w-full h-28 rounded-lg border-2 border-[#34180A] bg-[#4E2612]/60 shadow-inner" />
                    </motion.div>

                    {/* BATTANT DROIT 3D */}
                    <motion.div
                        initial={{ rotateY: 0 }}
                        animate={{ rotateY: isEntering ? 115 : 0 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: "right center" }}
                        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#5C2E16] to-[#45210E] border-l-2 border-[#231006] preserve-3d z-10 flex flex-col justify-between p-3 shadow-2xl"
                    >
                        {/* Panneau sculpté haut */}
                        <div className="w-full h-28 rounded-lg border-2 border-[#34180A] bg-[#4E2612]/60 shadow-inner" />
                        {/* Poignée dorée */}
                        <div className="self-start my-auto ml-1 w-3 h-8 rounded-full bg-gradient-to-b from-[#FDE047] to-[#CA8A04] shadow-md border border-[#713F12]" />
                        {/* Panneau sculpté bas */}
                        <div className="w-full h-28 rounded-lg border-2 border-[#34180A] bg-[#4E2612]/60 shadow-inner" />
                    </motion.div>

                    {/* COURONNE DE NOËL CENTRALE (disparaît à l'ouverture) */}
                    <motion.div
                        animate={
                            isEntering
                                ? { opacity: 0, scale: 0.5 }
                                : { opacity: 1, scale: 1, rotate: [-1.5, 1.5, -1.5] }
                        }
                        transition={{
                            rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                            opacity: { duration: 0.25 },
                        }}
                        className="absolute top-12 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                    >
                        <div className="w-24 h-24 rounded-full border-[12px] border-[#15803D] shadow-[0_8px_20px_rgba(0,0,0,0.7)] flex items-center justify-center bg-[#0B251B]/40 backdrop-blur-[1px]">
                            {/* Baies rouges et nœud */}
                            <span className="absolute -top-2 w-3 h-3 rounded-full bg-[#DC2626]" />
                            <span className="absolute top-2 -left-2 w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
                            <span className="absolute top-2 -right-2 w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
                            <div className="px-2 py-0.5 rounded bg-[#C81D25] text-[10px] font-bold text-[#FDE047] border border-[#FDE047]/60 shadow">
                                ENTRER
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Seuil enneigé */}
                <div className="mx-auto w-[94%] h-5 bg-gradient-to-r from-[#CBD5E1] via-[#FFFFFF] to-[#CBD5E1] rounded-full shadow-lg -mt-1 relative z-20" />
            </motion.div>

            {/* Boutons d'action sous la porte */}
            <motion.div
                animate={isEntering ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full"
            >
                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    disabled={isEntering}
                    onClick={handleEnterHouse}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#65B31D] to-[#3B730B] hover:from-[#76C926] hover:to-[#4A8B11] text-white font-bold text-lg shadow-xl shadow-[#65B31D]/30 border-2 border-[#D4AF37]/60 cursor-pointer transition-all"
                >
                    <DoorOpen className="w-6 h-6 text-[#FFF248]" />
                    <span>{hasSavedDraw ? "Nouveau tirage" : "Ouvrir la porte du chalet"}</span>
                </motion.button>

                {hasSavedDraw && (
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        disabled={isEntering}
                        onClick={onResume}
                        className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#143D2D] hover:bg-[#1B4F3B] text-[#F3D06B] font-semibold border border-[#D4AF37]/40 shadow-lg cursor-pointer transition-colors"
                    >
                        <RotateCcw className="w-4 h-4" />
                        <span>Reprendre le tirage</span>
                    </motion.button>
                )}
            </motion.div>
        </motion.section>
    );
}