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
        // Ajoute ici ta logique pour jouer/mettre en pause ton fichier audio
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
    };

    return (
        <main className="relative min-h-screen w-full overflow-hidden film-grain">
            {/* Bouton Audio style gravure laiton */}
            <button
                onClick={handleToggleAudio}
                aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                className="fixed top-5 right-5 z-40 p-2.5 bg-[#0d0b09]/80 border border-[#c5a059]/35 text-[#c5a059] hover:bg-[#1a1612] backdrop-blur-md transition-colors cursor-pointer"
            >
                {isMuted ? (
                    <VolumeX className="w-4 h-4 text-[#786f61]" />
                ) : (
                    <Volume2 className="w-4 h-4" />
                )}
            </button>

            {/* Scène 3D persistante en arrière-plan */}
            <GreatHall3D isBurningRed={isBurningRed} />

            {/* Navigation animée entre les 3 écrans */}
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
        </main>
    );
}
