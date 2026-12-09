import { AnimatePresence } from "motion/react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { generateSecretSantaDraw } from "./utils/draw";
import Snowfall from "./components/Snowfall";
import Landing from "./components/Landing";
import ParticipantsForm from "./components/ParticipantsForm";
import DrawReveal from "./components/DrawReveal";

export default function App() {
    // Persistance automatique de l'étape, des participants et du tirage
    const [step, setStep] = useLocalStorage("santa_step", "landing");
    const [participants, setParticipants] = useLocalStorage("santa_participants", []);
    const [pairs, setPairs] = useLocalStorage("santa_pairs", []);

    // Démarrer une nouvelle configuration
    const handleStartNew = () => {
        setPairs([]);
        setStep("participants");
    };

    // Reprendre un tirage déjà généré
    const handleResumeDraw = () => {
        if (pairs.length >= 3) {
            setStep("draw");
        } else {
            setStep("participants");
        }
    };

    // Générer le tirage et passer à l'écran de révélation
    const handleLaunchDraw = () => {
        const generatedPairs = generateSecretSantaDraw(participants);
        setPairs(generatedPairs);
        setStep("draw");
    };

    // Marquer un participant comme ayant déjà vu sa carte
    const handleMarkRevealed = (giverName) => {
        setPairs((prevPairs) =>
            prevPairs.map((pair) =>
                pair.giver === giverName ? { ...pair, revealed: true } : pair
            )
        );
    };

    // Réinitialiser complètement l'application
    const handleResetAll = () => {
        setParticipants([]);
        setPairs([]);
        setStep("landing");
    };

    return (
        <div className="relative min-h-screen flex flex-col justify-between bg-linear-to-b from-[#081C14] via-[#0B251B] to-[#06140E] font-sans overflow-x-hidden">
            {/* Décor de flocons animés */}
            <Snowfall />

            {/* Contenu principal centré */}
            <main className="relative z-10 flex-1 flex items-center justify-center py-8">
                <AnimatePresence mode="wait">
                    {step === "landing" && (
                        <Landing
                            key="landing"
                            onStart={handleStartNew}
                            hasSavedDraw={pairs.length >= 3}
                            onResume={handleResumeDraw}
                        />
                    )}

                    {step === "participants" && (
                        <ParticipantsForm
                            key="participants"
                            participants={participants}
                            setParticipants={setParticipants}
                            onLaunchDraw={handleLaunchDraw}
                            onBack={() => setStep("landing")}
                        />
                    )}

                    {step === "draw" && (
                        <DrawReveal
                            key="draw"
                            pairs={pairs}
                            onMarkRevealed={handleMarkRevealed}
                            onResetAll={handleResetAll}
                            onEditParticipants={() => setStep("participants")}
                        />
                    )}
                </AnimatePresence>
            </main>

            {/* Pied de page discret */}
            <footer className="relative z-10 py-4 text-center text-xs text-[#FDFBF7]/40">
                Secret Santa • Mode Pass & Play
            </footer>
        </div>
    );
}