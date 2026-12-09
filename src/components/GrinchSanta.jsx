import { motion } from "motion/react";

/**
 * Mascotte Père Noël style Grinch animée par Motion.
 * @param {"idle" | "peeking" | "covering"} mood
 * - idle : sourire malicieux, clignement d'yeux naturel
 * - peeking : yeux jaunes grands ouverts, sourcil haussé, il dévoile le nom
 * - covering : mains vertes plaquées sur les yeux (mode anti-spoiler)
 */
export default function GrinchSanta({ mood = "idle" }) {
    const isCovering = mood === "covering";
    const isPeeking = mood === "peeking";

    return (
        <motion.div
            animate={
                isPeeking
                    ? { y: [0, -6, 0], rotate: [0, -2, 2, 0] }
                    : isCovering
                        ? { rotate: [0, -4, 4, -2, 0] }
                        : { y: [0, -4, 0] }
            }
            transition={{
                duration: isPeeking ? 1.8 : 3,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="relative w-44 h-44 mx-auto select-none drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]"
        >
            <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                <defs>
                    <radialGradient id="grinchFur" cx="50%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#9EE83B" />
                        <stop offset="65%" stopColor="#65B31D" />
                        <stop offset="100%" stopColor="#3B730B" />
                    </radialGradient>
                    <linearGradient id="santaHat" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#E11D2E" />
                        <stop offset="100%" stopColor="#7F0913" />
                    </linearGradient>
                </defs>

                {/* Touffes de poils sur les joues */}
                <path
                    d="M42 115 Q22 110 28 125 Q18 132 36 138 Q26 148 48 148 Z"
                    fill="#559C15"
                />
                <path
                    d="M158 115 Q178 110 172 125 Q182 132 164 138 Q174 148 152 148 Z"
                    fill="#559C15"
                />

                {/* Tête en forme de poire iconique du Grinch */}
                <path
                    d="M100 45 C135 45, 148 80, 155 115 C162 148, 138 175, 100 175 C62 175, 38 148, 45 115 C52 80, 65 45, 100 45 Z"
                    fill="url(#grinchFur)"
                    stroke="#2E5B07"
                    strokeWidth="2.5"
                />

                {/* Bonnet de Père Noël tombant sur le côté */}
                <motion.g
                    animate={{ rotate: isPeeking ? [-2, 3, -2] : [0, 1.5, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ originX: "100px", originY: "55px" }}
                >
                    <path
                        d="M52 62 C60 15, 135 5, 168 48 C178 62, 185 82, 178 92 C168 85, 155 68, 145 62 Z"
                        fill="url(#santaHat)"
                    />
                    {/* Pompon */}
                    <circle cx="179" cy="93" r="12" fill="#FDFBF7" />
                    {/* Bordure fourrure blanche du bonnet */}
                    <rect
                        x="44"
                        y="50"
                        width="112"
                        height="20"
                        rx="10"
                        fill="#FDFBF7"
                        stroke="#E5DEC9"
                        strokeWidth="2"
                    />
                </motion.g>

                {/* Sourcils froncés malicieux */}
                <motion.g
                    animate={{
                        y: isPeeking ? -4 : isCovering ? 3 : 0,
                        rotate: isPeeking ? 4 : 0,
                    }}
                >
                    <path
                        d="M58 88 Q76 98 92 94"
                        fill="none"
                        stroke="#244A04"
                        strokeWidth="5"
                        strokeLinecap="round"
                    />
                    <path
                        d="M142 88 Q124 98 108 94"
                        fill="none"
                        stroke="#244A04"
                        strokeWidth="5"
                        strokeLinecap="round"
                    />
                </motion.g>

                {/* Yeux jaunes expressifs */}
                <g>
                    {/* Œil gauche */}
                    <ellipse cx="77" cy="105" rx="13" ry="10" fill="#FFF248" stroke="#244A04" strokeWidth="2" />
                    <motion.circle
                        cx="79"
                        cy="105"
                        r={isPeeking ? "5.5" : "4.5"}
                        fill="#B91C1C"
                        animate={{ x: isPeeking ? [0, 2, -2, 0] : 0 }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <circle cx="77" cy="103" r="1.5" fill="#FFFFFF" />

                    {/* Œil droit */}
                    <ellipse cx="123" cy="105" rx="13" ry="10" fill="#FFF248" stroke="#244A04" strokeWidth="2" />
                    <motion.circle
                        cx="121"
                        cy="105"
                        r={isPeeking ? "5.5" : "4.5"}
                        fill="#B91C1C"
                        animate={{ x: isPeeking ? [0, 2, -2, 0] : 0 }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <circle cx="119" cy="103" r="1.5" fill="#FFFFFF" />

                    {/* Paupières fermées (quand covering ou clignement) */}
                    <motion.g
                        initial={false}
                        animate={{ scaleY: isCovering ? 1 : 0 }}
                        transition={{ duration: 0.18 }}
                        style={{ originY: "95px" }}
                    >
                        <ellipse cx="77" cy="105" rx="13.5" ry="10.5" fill="#559C15" stroke="#244A04" strokeWidth="2" />
                        <path d="M65 106 Q77 112 89 106" fill="none" stroke="#244A04" strokeWidth="2.5" />
                        <ellipse cx="123" cy="105" rx="13.5" ry="10.5" fill="#559C15" stroke="#244A04" strokeWidth="2" />
                        <path d="M111 106 Q123 112 135 106" fill="none" stroke="#244A04" strokeWidth="2.5" />
                    </motion.g>
                </g>

                {/* Petit nez retroussé */}
                <path
                    d="M94 122 Q100 116 106 122 Q100 127 94 122 Z"
                    fill="#3B730B"
                />

                {/* Sourire machiavélique XXL */}
                <motion.path
                    d={
                        isPeeking
                            ? "M56 134 Q100 168 144 134"
                            : isCovering
                                ? "M72 146 Q100 138 128 146"
                                : "M60 138 Q100 160 140 138"
                    }
                    fill="none"
                    stroke="#1E3F03"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                />
                {/* Fossettes du sourire */}
                <path d="M55 133 Q61 136 58 143" fill="none" stroke="#1E3F03" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M145 133 Q139 136 142 143" fill="none" stroke="#1E3F03" strokeWidth="2.5" strokeLinecap="round" />

                {/* MAINS VERTES POILUES QUI SE PLAQUENT SUR LES YEUX (Anti-Spoiler) */}
                <motion.g
                    initial={false}
                    animate={{
                        y: isCovering ? 0 : 85,
                        opacity: isCovering ? 1 : 0,
                        scale: isCovering ? 1 : 0.8,
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                >
                    {/* Main gauche */}
                    <path
                        d="M48 125 C44 95, 62 82, 85 88 C95 91, 96 115, 86 122 C72 128, 52 132, 48 125 Z"
                        fill="#76C926"
                        stroke="#244A04"
                        strokeWidth="2.5"
                    />
                    <path d="M62 88 L64 114 M72 87 L73 115 M81 89 L81 116" stroke="#244A04" strokeWidth="2" strokeLinecap="round" />

                    {/* Main droite */}
                    <path
                        d="M152 125 C156 95, 138 82, 115 88 C105 91, 104 115, 114 122 C128 128, 148 132, 152 125 Z"
                        fill="#76C926"
                        stroke="#244A04"
                        strokeWidth="2.5"
                    />
                    <path d="M138 88 L136 114 M128 87 L127 115 M119 89 L119 116" stroke="#244A04" strokeWidth="2" strokeLinecap="round" />
                </motion.g>
            </svg>
        </motion.div>
    );
}