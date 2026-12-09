import { motion } from "motion/react";
import { useMemo } from "react";

export default function Snowfall() {
    // Génération stable de 28 flocons pour éviter tout recalcul au re-render
    const snowflakes = useMemo(() => {
        return Array.from({ length: 28 }, (_, i) => ({
            id: i,
            left: `${(i * 3.7) % 100}%`,
            size: (i % 3) * 3 + 4, // 4px, 7px ou 10px
            duration: (i % 5) * 3 + 8, // entre 8s et 20s
            delay: (i % 7) * -1.5,
            drift: i % 2 === 0 ? 25 : -25,
            opacity: (i % 4) * 0.15 + 0.25,
        }));
    }, []);

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 overflow-hidden pointer-events-none z-0"
        >
            {snowflakes.map((flake) => (
                <motion.div
                    key={flake.id}
                    initial={{ y: -20, x: 0, opacity: 0 }}
                    animate={{
                        y: "105vh",
                        x: [0, flake.drift, 0],
                        opacity: [0, flake.opacity, flake.opacity, 0],
                    }}
                    transition={{
                        duration: flake.duration,
                        repeat: Infinity,
                        delay: flake.delay,
                        ease: "linear",
                    }}
                    style={{
                        left: flake.left,
                        width: flake.size,
                        height: flake.size,
                    }}
                    className="absolute rounded-full bg-white blur-[0.5px]"
                />
            ))}
        </div>
    );
}