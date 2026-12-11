import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateSecretSantaDraw } from './utils/draw';
import GreatHall3D from './components/GreatHall3D';
import Landing from './components/Landing';
import ParticipantsForm from './components/ParticipantsForm';
import DrawReveal from './components/DrawReveal';

export default function App() {
    const [screen, setScreen] = useState('landing'); // 'landing' | 'participants' | 'reveal'
    const [participants, setParticipants] = useLocalStorage('goblet_participants', []);
    const [pairs, setPairs] = useLocalStorage('goblet_pairs', []);
    const [isBurningRed, setIsBurningRed] = useState(false);
    const [isMuted, setIsMuted] = useState(true);

    const handleToggleAudio = () => {
        setIsMuted((prev) => !prev);
    };

    const handleAddParticipant = (name) => {
        setParticipants((prev) => [...prev, name]);
    };

    const handleRemoveParticipant = (nameToRemove) => {
        setParticipants((prev) => prev.filter((p) => p !== nameToRemove));
    };

    const handleLaunchDraw = () => {
        const generatedPairs = generateSecretSantaDraw(participants);
        setPairs(generatedPairs);
        setIsBurningRed(false);
        setScreen('reveal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleMarkRevealed = (giverName) => {
        setPairs((prev) =>
            prev.map((pair) =>
                pair.giver === giverName ? { ...pair, revealed: true } : pair
            )
        );
    };

    const handleResetAll = () => {
        setPairs([]);
        setIsBurningRed(false);
        setScreen('participants');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <main className="relative min-h-dvh w-full film-grain">
            {/* Bouton Audio fixe en haut à droite */}
            <button
                onClick={handleToggleAudio}
                aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                className="fixed top-4 right-4 sm:top-5 sm:right-5 z-40 p-3 rounded-sm hall-glass-btn text-gold cursor-pointer"
            >
                {isMuted ? (
                    <VolumeX className="w-5 h-5 text-gold-dim" />
                ) : (
                    <Volume2 className="w-5 h-5 text-gold" />
                )}
            </button>

            {/* Scène 3D persistante en arrière-plan : z-0 (et non -z-10) pour rester au-dessus du fond du body */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <GreatHall3D isBurningRed={isBurningRed} />
            </div>

            {/* Contenu UI défilant au premier plan (z-10) */}
            <div className="relative z-10 w-full">
                <AnimatePresence mode="wait">
                    {screen === 'landing' && (
                        <Landing
                            key="landing"
                            onStart={() => setScreen('participants')}
                            hasSavedSession={pairs.length >= 3}
                            onResume={() => setScreen('reveal')}
                        />
                    )}

                    {screen === 'participants' && (
                        <ParticipantsForm
                            key="participants"
                            participants={participants}
                            onAddParticipant={handleAddParticipant}
                            onRemoveParticipant={handleRemoveParticipant}
                            onLaunchDraw={handleLaunchDraw}
                            onBack={() => setScreen('landing')}
                        />
                    )}

                    {screen === 'reveal' && (
                        <DrawReveal
                            key="reveal"
                            pairs={pairs}
                            onMarkRevealed={handleMarkRevealed}
                            onResetAll={handleResetAll}
                            onFlameColorChange={setIsBurningRed}
                        />
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}