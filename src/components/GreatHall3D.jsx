import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, Float, MeshReflectorMaterial, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

function useHogwartsTextures() {
    return useMemo(() => {
        // 1. Pierre taillée
        const stoneCanvas = document.createElement('canvas');
        stoneCanvas.width = 512;
        stoneCanvas.height = 512;
        const sCtx = stoneCanvas.getContext('2d');
        sCtx.fillStyle = '#1b1917';
        sCtx.fillRect(0, 0, 512, 512);
        for (let y = 0; y < 512; y += 32) {
            const offset = (y / 32) % 2 === 0 ? 0 : 32;
            for (let x = -32; x < 512; x += 64) {
                const shade = 24 + Math.floor(Math.random() * 14);
                sCtx.fillStyle = `rgb(${shade + 4}, ${shade + 2}, ${shade})`;
                sCtx.fillRect(x + offset + 2, y + 2, 60, 28);
            }
        }
        const stoneTex = new THREE.CanvasTexture(stoneCanvas);
        stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
        stoneTex.repeat.set(3, 6);

        // 2. Vitrail Gothique en Ogive
        const winCanvas = document.createElement('canvas');
        winCanvas.width = 256;
        winCanvas.height = 512;
        const wCtx = winCanvas.getContext('2d');
        wCtx.beginPath();
        wCtx.moveTo(20, 512);
        wCtx.lineTo(20, 180);
        wCtx.quadraticCurveTo(20, 40, 128, 10);
        wCtx.quadraticCurveTo(236, 40, 236, 180);
        wCtx.lineTo(236, 512);
        wCtx.closePath();

        const grad = wCtx.createLinearGradient(0, 0, 0, 512);
        grad.addColorStop(0, '#1e3a8a');
        grad.addColorStop(0.5, '#1d4ed8');
        grad.addColorStop(1, '#0f172a');
        wCtx.fillStyle = grad;
        wCtx.fill();

        wCtx.strokeStyle = '#0c0a09';
        wCtx.lineWidth = 8;
        wCtx.stroke();
        wCtx.lineWidth = 4;
        [85, 128, 171].forEach((x) => {
            wCtx.beginPath();
            wCtx.moveTo(x, 40);
            wCtx.lineTo(x, 512);
            wCtx.stroke();
        });
        for (let y = 120; y < 512; y += 75) {
            wCtx.beginPath();
            wCtx.moveTo(20, y);
            wCtx.lineTo(236, y);
            wCtx.stroke();
        }
        const windowTex = new THREE.CanvasTexture(winCanvas);

        // 3. Rosace Gothique du fond
        const roseCanvas = document.createElement('canvas');
        roseCanvas.width = 512;
        roseCanvas.height = 512;
        const rCtx = roseCanvas.getContext('2d');
        rCtx.beginPath();
        rCtx.arc(256, 256, 240, 0, Math.PI * 2);
        rCtx.fillStyle = '#1e3a8a';
        rCtx.fill();
        rCtx.strokeStyle = '#0c0a09';
        rCtx.lineWidth = 14;
        rCtx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            rCtx.beginPath();
            rCtx.moveTo(256, 256);
            rCtx.lineTo(256 + Math.cos(a) * 240, 256 + Math.sin(a) * 240);
            rCtx.lineWidth = 6;
            rCtx.stroke();
        }
        rCtx.beginPath();
        rCtx.arc(256, 256, 130, 0, Math.PI * 2);
        rCtx.stroke();
        const roseTex = new THREE.CanvasTexture(roseCanvas);

        // 4. Bannières héraldiques des 4 Maisons
        const createHouseBanner = ({ bg1, bg2, accent, letter, motto, emblemType }) => {
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 640;
            const ctx = c.getContext('2d');

            ctx.beginPath();
            ctx.moveTo(12, 10);
            ctx.lineTo(244, 10);
            ctx.lineTo(244, 510);
            ctx.lineTo(128, 625);
            ctx.lineTo(12, 510);
            ctx.closePath();

            const bgGrad = ctx.createLinearGradient(0, 0, 0, 625);
            bgGrad.addColorStop(0, bg1);
            bgGrad.addColorStop(0.6, bg2);
            bgGrad.addColorStop(1, '#090807');
            ctx.fillStyle = bgGrad;
            ctx.fill();

            ctx.save();
            ctx.clip();
            ctx.fillStyle = accent;
            ctx.globalAlpha = 0.22;
            ctx.fillRect(36, 0, 22, 640);
            ctx.fillRect(198, 0, 22, 640);
            ctx.globalAlpha = 1;
            ctx.restore();

            ctx.strokeStyle = accent;
            ctx.lineWidth = 7;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(24, 22);
            ctx.lineTo(232, 22);
            ctx.lineTo(232, 502);
            ctx.lineTo(128, 606);
            ctx.lineTo(24, 502);
            ctx.closePath();
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(64, 155);
            ctx.lineTo(192, 155);
            ctx.lineTo(192, 275);
            ctx.quadraticCurveTo(192, 345, 128, 375);
            ctx.quadraticCurveTo(64, 345, 64, 275);
            ctx.closePath();
            ctx.fillStyle = '#0f0d0b';
            ctx.fill();
            ctx.strokeStyle = accent;
            ctx.lineWidth = 5;
            ctx.stroke();

            ctx.strokeStyle = accent;
            ctx.fillStyle = accent;
            ctx.lineWidth = 4;

            if (emblemType === 'lion') {
                ctx.beginPath();
                ctx.arc(128, 255, 36, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(104, 210);
                ctx.lineTo(114, 194);
                ctx.lineTo(128, 206);
                ctx.lineTo(142, 194);
                ctx.lineTo(152, 210);
                ctx.stroke();
            } else if (emblemType === 'eagle') {
                ctx.beginPath();
                ctx.moveTo(128, 285);
                ctx.lineTo(78, 225);
                ctx.lineTo(108, 240);
                ctx.lineTo(128, 215);
                ctx.lineTo(148, 240);
                ctx.lineTo(178, 225);
                ctx.closePath();
                ctx.stroke();
            } else if (emblemType === 'serpent') {
                ctx.beginPath();
                ctx.moveTo(148, 205);
                ctx.bezierCurveTo(95, 205, 95, 255, 128, 260);
                ctx.bezierCurveTo(162, 265, 162, 315, 108, 315);
                ctx.lineWidth = 7;
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.moveTo(85, 280);
                ctx.lineTo(128, 225);
                ctx.lineTo(171, 280);
                ctx.lineWidth = 7;
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(128, 290, 12, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.font = 'bold 54px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = accent;
            ctx.fillText(letter, 128, 112);

            ctx.font = 'bold 20px Georgia, serif';
            ctx.fillText(motto, 128, 445);

            return new THREE.CanvasTexture(c);
        };

        const houseBanners = {
            gryffindor: createHouseBanner({
                bg1: '#7f1d1d',
                bg2: '#450a0a',
                accent: '#eab308',
                letter: 'G',
                motto: 'GRYFFONDOR',
                emblemType: 'lion',
            }),
            ravenclaw: createHouseBanner({
                bg1: '#1e3a8a',
                bg2: '#172554',
                accent: '#d97706',
                letter: 'S',
                motto: 'SERDAIGLE',
                emblemType: 'eagle',
            }),
            slytherin: createHouseBanner({
                bg1: '#14532d',
                bg2: '#052e16',
                accent: '#cbd5e1',
                letter: 'S',
                motto: 'SERPENTARD',
                emblemType: 'serpent',
            }),
            hufflepuff: createHouseBanner({
                bg1: '#ca8a04',
                bg2: '#713f12',
                accent: '#1c1917',
                letter: 'P',
                motto: 'POUFSOUFFLE',
                emblemType: 'badger',
            }),
        };

        // 5. Texture d'anneau runique lumineux autour de la Ligne d'Âge
        const runeCanvas = document.createElement('canvas');
        runeCanvas.width = 512;
        runeCanvas.height = 512;
        const rnCtx = runeCanvas.getContext('2d');
        rnCtx.strokeStyle = '#38bdf8';
        rnCtx.lineWidth = 4;
        rnCtx.beginPath();
        rnCtx.arc(256, 256, 238, 0, Math.PI * 2);
        rnCtx.stroke();
        rnCtx.beginPath();
        rnCtx.arc(256, 256, 210, 0, Math.PI * 2);
        rnCtx.stroke();

        rnCtx.font = 'bold 18px Georgia, serif';
        rnCtx.fillStyle = '#7dd3fc';
        rnCtx.textAlign = 'center';
        const runes = 'ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ ᛜ ᛞ ᛟ'.split(' ');
        runes.forEach((r, idx) => {
            const a = (idx / runes.length) * Math.PI * 2;
            rnCtx.save();
            rnCtx.translate(256 + Math.cos(a) * 224, 256 + Math.sin(a) * 224);
            rnCtx.rotate(a + Math.PI / 2);
            rnCtx.fillText(r, 0, 6);
            rnCtx.restore();
        });
        const runeRingTex = new THREE.CanvasTexture(runeCanvas);

        return { stoneTex, windowTex, roseTex, houseBanners, runeRingTex };
    }, []);
}

const flameVertexShader = `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uTurbulence;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float h = pow(uv.y, 1.35);
    float w1 = sin(pos.y * 4.5 - uTime * uSpeed) * 0.2 * h;
    float w2 = cos(pos.x * 5.0 + pos.z * 5.0 - uTime * (uSpeed * 0.85)) * 0.15 * h;
    pos.x += (w1 + w2) * uTurbulence;
    pos.z += (w2 - w1) * uTurbulence;
    pos.x *= mix(1.0, 0.2, uv.y);
    pos.z *= mix(1.0, 0.2, uv.y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const flameFragmentShader = `
  uniform vec3 uColorCore;
  uniform vec3 uColorMid;
  uniform vec3 uColorTip;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float vMask = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.1, vUv.y);
    float tongue = sin(vUv.x * 18.8495 + uTime * 4.5) * 0.18 + 0.82;
    float lick = smoothstep(0.32, 0.95, tongue * (1.15 - vUv.y));
    vec3 col = mix(uColorCore, uColorMid, smoothstep(0.0, 0.45, vUv.y));
    col = mix(col, uColorTip, smoothstep(0.45, 0.95, vUv.y));
    gl_FragColor = vec4(col * 1.45, vMask * lick * 0.92);
  }
`;

function GobletAndFire({ isBurningRed, throwCount, stoneTex, runeRingTex }) {
    const gobletRef = useRef();
    const fireLightRef = useRef();
    const runeRingRef = useRef();
    const scrollGroupRef = useRef();
    const burstRef = useRef();
    const animState = useRef({ scrollProgress: 1, burstIntensity: 0 });

    useEffect(() => {
        if (throwCount > 0) animState.current.scrollProgress = 0;
    }, [throwCount]);

    // Coupe de Feu sculptée avec détails sur le pied et la vasque
    const gobletPoints = useMemo(() => [
        new THREE.Vector2(0.0, -1.25),
        new THREE.Vector2(0.92, -1.25),
        new THREE.Vector2(0.86, -1.12),
        new THREE.Vector2(0.75, -1.02),
        new THREE.Vector2(0.36, -0.82),
        new THREE.Vector2(0.28, -0.45),
        new THREE.Vector2(0.34, -0.25),
        new THREE.Vector2(0.25, -0.05),
        new THREE.Vector2(0.48, 0.22),
        new THREE.Vector2(0.98, 0.72),
        new THREE.Vector2(1.16, 1.15),
        new THREE.Vector2(1.06, 1.24),
        new THREE.Vector2(0.92, 1.2),
        new THREE.Vector2(0.82, 0.75),
        new THREE.Vector2(0.0, 0.62),
    ], []);

    const outerUniforms = useMemo(() => ({
        uTime: { value: 0 },
        uSpeed: { value: 7.5 },
        uTurbulence: { value: 1.0 },
        uColorCore: { value: new THREE.Color('#bae6fd') },
        uColorMid: { value: new THREE.Color('#0284c7') },
        uColorTip: { value: new THREE.Color('#1d4ed8') },
    }), []);

    const innerUniforms = useMemo(() => ({
        uTime: { value: 10 },
        uSpeed: { value: 10.5 },
        uTurbulence: { value: 0.75 },
        uColorCore: { value: new THREE.Color('#ffffff') },
        uColorMid: { value: new THREE.Color('#7dd3fc') },
        uColorTip: { value: new THREE.Color('#0ea5e9') },
    }), []);

    useFrame((state, delta) => {
        const t = state.clock.getElapsedTime();
        outerUniforms.uTime.value = t;
        innerUniforms.uTime.value = t + 3.1;

        const cCore = new THREE.Color(isBurningRed ? '#fef9c3' : '#bae6fd');
        const cMid = new THREE.Color(isBurningRed ? '#ea580c' : '#0284c7');
        const cTip = new THREE.Color(isBurningRed ? '#b91c1c' : '#1e3a8a');

        outerUniforms.uColorCore.value.lerp(cCore, 0.08);
        outerUniforms.uColorMid.value.lerp(cMid, 0.08);
        outerUniforms.uColorTip.value.lerp(cTip, 0.08);

        innerUniforms.uColorMid.value.lerp(
            new THREE.Color(isBurningRed ? '#fde047' : '#7dd3fc'),
            0.08
        );
        innerUniforms.uColorTip.value.lerp(
            new THREE.Color(isBurningRed ? '#dc2626' : '#0284c7'),
            0.08
        );

        if (gobletRef.current) {
            gobletRef.current.rotation.y += delta * (isBurningRed ? 1.2 : 0.22);
            if (isBurningRed) {
                gobletRef.current.position.x = Math.sin(t * 50) * 0.035;
                gobletRef.current.position.z = Math.cos(t * 45) * 0.035;
            } else {
                gobletRef.current.position.x = THREE.MathUtils.lerp(gobletRef.current.position.x, 0, 0.1);
                gobletRef.current.position.z = THREE.MathUtils.lerp(gobletRef.current.position.z, 0, 0.1);
            }
        }

        // Rotation lente de l'anneau runique de la Ligne d'Âge
        if (runeRingRef.current) {
            runeRingRef.current.rotation.z += delta * 0.15;
        }

        // Parchemin qui vole devant la caméra rapprochée jusque dans la Coupe
        if (scrollGroupRef.current) {
            if (animState.current.scrollProgress < 1) {
                animState.current.scrollProgress = Math.min(1, animState.current.scrollProgress + delta * 1.15);
                const p = animState.current.scrollProgress;
                scrollGroupRef.current.visible = true;
                scrollGroupRef.current.position.set(
                    THREE.MathUtils.lerp(-0.9, 0, p),
                    THREE.MathUtils.lerp(1.3, 1.35, p) + Math.sin(p * Math.PI) * 0.85,
                    THREE.MathUtils.lerp(1.8, 0, p)
                );
                scrollGroupRef.current.rotation.set(p * 7.5, p * 5.2, p * 4.0);
                if (p > 0.78) {
                    const burn = 1 - (p - 0.78) / 0.22;
                    scrollGroupRef.current.scale.setScalar(Math.max(0.01, burn));
                    animState.current.burstIntensity = 1.0;
                } else {
                    scrollGroupRef.current.scale.setScalar(0.95);
                }
            } else {
                scrollGroupRef.current.visible = false;
            }
        }

        animState.current.burstIntensity = THREE.MathUtils.lerp(animState.current.burstIntensity, 0, 0.07);
        const burst = animState.current.burstIntensity;
        outerUniforms.uTurbulence.value = (isBurningRed ? 1.6 : 1.0) + burst * 1.2;

        if (fireLightRef.current) {
            fireLightRef.current.color.lerp(cMid, 0.08);
            fireLightRef.current.intensity = (isBurningRed ? 20 : 13) + burst * 18 + Math.sin(t * 15) * 1.6;
        }

        if (burstRef.current) {
            burstRef.current.scale.setScalar(1 + burst * 1.3);
            burstRef.current.material.opacity = burst * 0.75;
        }
    });

    return (
        <group position={[0, -0.35, 0]}>
            {/* Piédestal octogonal */}
            <mesh position={[0, -1.8, 0]} receiveShadow>
                <cylinderGeometry args={[1.15, 1.45, 1.1, 8]} />
                <meshStandardMaterial map={stoneTex} color="#57534e" roughness={0.85} />
            </mesh>

            {/* Anneau runique de la Ligne d'Âge */}
            <mesh ref={runeRingRef} position={[0, -2.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[5.2, 5.2]} />
                <meshBasicMaterial
                    map={runeRingTex}
                    transparent
                    opacity={0.85}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            {/* Coupe de Feu */}
            <mesh ref={gobletRef}>
                <latheGeometry args={[gobletPoints, 48]} />
                <meshStandardMaterial color="#443224" roughness={0.4} metalness={0.7} />
            </mesh>

            {/* Flamme externe */}
            <mesh position={[0, 1.55, 0]} scale={[1, isBurningRed ? 1.45 : 1.05, 1]}>
                <cylinderGeometry args={[0.35, 0.82, 2.1, 32, 24, true]} />
                <shaderMaterial
                    vertexShader={flameVertexShader}
                    fragmentShader={flameFragmentShader}
                    uniforms={outerUniforms}
                    transparent
                    depthWrite={false}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            {/* Cœur de flamme */}
            <mesh position={[0, 1.35, 0]} scale={[0.68, isBurningRed ? 1.25 : 0.9, 0.68]}>
                <cylinderGeometry args={[0.25, 0.65, 1.6, 24, 16, true]} />
                <shaderMaterial
                    vertexShader={flameVertexShader}
                    fragmentShader={flameFragmentShader}
                    uniforms={innerUniforms}
                    transparent
                    depthWrite={false}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            <mesh ref={burstRef} position={[0, 1.4, 0]}>
                <sphereGeometry args={[0.85, 16, 16]} />
                <meshBasicMaterial color="#7dd3fc" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>

            <group ref={scrollGroupRef} visible={false}>
                <mesh>
                    <boxGeometry args={[0.6, 0.02, 0.42]} />
                    <meshStandardMaterial color="#f3e5ab" emissive="#d97706" emissiveIntensity={0.45} />
                </mesh>
                <mesh position={[0.14, 0.02, 0.08]}>
                    <cylinderGeometry args={[0.055, 0.055, 0.02, 12]} />
                    <meshStandardMaterial color="#991b1b" />
                </mesh>
            </group>

            <pointLight ref={fireLightRef} position={[0, 1.7, 0.2]} intensity={13} distance={26} />
        </group>
    );
}

function GreatHallArchitecture({ stoneTex, windowTex, roseTex, houseBanners }) {
    const bays = [18, 12, 6, 0, -6, -12];

    const bannerPlacements = [
        { x: -4.6, z: 12, tex: houseBanners.gryffindor },
        { x: 4.6, z: 12, tex: houseBanners.ravenclaw },
        { x: -4.6, z: 4, tex: houseBanners.slytherin },
        { x: 4.6, z: 4, tex: houseBanners.hufflepuff },
        { x: -4.6, z: -4, tex: houseBanners.gryffindor },
        { x: 4.6, z: -4, tex: houseBanners.slytherin },
    ];

    const candles = useMemo(() => {
        return Array.from({ length: 64 }, (_, i) => {
            const side = i % 2 === 0 ? -1 : 1;
            return {
                id: i,
                pos: [
                    side * (2.5 + (i % 5) * 0.95),
                    2.6 + ((i * 0.6) % 3.2),
                    19 - (i * 0.52),
                ],
                speed: 1.1 + (i % 4) * 0.25,
            };
        });
    }, []);

    return (
        <group>
            {/* Plafond étoilé magique de la Grande Salle */}
            <Stars radius={35} depth={20} count={1800} factor={3} saturation={0.3} fade speed={0.5} />

            <mesh position={[0, -2.7, 3]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[20, 48]} />
                <MeshReflectorMaterial
                    blur={[250, 80]}
                    resolution={512}
                    mixBlur={1}
                    mixStrength={25}
                    roughness={0.72}
                    color="#171513"
                    metalness={0.3}
                />
            </mesh>

            <mesh position={[0, -2.45, -10]}>
                <boxGeometry args={[15, 0.5, 6]} />
                <meshStandardMaterial map={stoneTex} color="#292524" roughness={0.85} />
            </mesh>

            {[-5.2, -2.7, 2.7, 5.2].map((tableX, idx) => (
                <group key={idx} position={[tableX, -1.95, 7]}>
                    <mesh>
                        <boxGeometry args={[1.05, 0.14, 22]} />
                        <meshStandardMaterial color="#3b2314" roughness={0.65} />
                    </mesh>
                    <mesh position={[tableX < 0 ? 0.8 : -0.8, -0.35, 0]}>
                        <boxGeometry args={[0.35, 0.1, 22]} />
                        <meshStandardMaterial color="#29170d" roughness={0.75} />
                    </mesh>
                    {[-7, 0, 7].map((cz, cIdx) => (
                        <group key={cIdx} position={[0, 0.3, cz]}>
                            <mesh>
                                <cylinderGeometry args={[0.04, 0.08, 0.45, 8]} />
                                <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.3} />
                            </mesh>
                            <mesh position={[0, 0.28, 0]}>
                                <sphereGeometry args={[0.05, 8, 8]} />
                                <meshBasicMaterial color="#fde047" toneMapped={false} />
                            </mesh>
                        </group>
                    ))}
                </group>
            ))}

            {bays.map((z, idx) => (
                <group key={idx} position={[0, 0, z]}>
                    <mesh position={[-7.8, 2.8, 0]}>
                        <boxGeometry args={[0.6, 12, 6]} />
                        <meshStandardMaterial map={stoneTex} color="#292524" roughness={0.9} />
                    </mesh>
                    <mesh position={[7.8, 2.8, 0]}>
                        <boxGeometry args={[0.6, 12, 6]} />
                        <meshStandardMaterial map={stoneTex} color="#292524" roughness={0.9} />
                    </mesh>

                    <mesh position={[-7.1, 2.5, 2.8]}>
                        <cylinderGeometry args={[0.38, 0.45, 11, 12]} />
                        <meshStandardMaterial map={stoneTex} color="#36322e" roughness={0.85} />
                    </mesh>
                    <mesh position={[7.1, 2.5, 2.8]}>
                        <cylinderGeometry args={[0.38, 0.45, 11, 12]} />
                        <meshStandardMaterial map={stoneTex} color="#36322e" roughness={0.85} />
                    </mesh>

                    <mesh position={[0, 6.8, 2.8]}>
                        <torusGeometry args={[7.2, 0.26, 8, 32, Math.PI]} />
                        <meshStandardMaterial color="#271a12" roughness={0.8} />
                    </mesh>

                    {/* Vitraux + faisceau de clair de lune doux */}
                    <mesh position={[-7.45, 2.8, 0]} rotation={[0, Math.PI / 2, 0]}>
                        <planeGeometry args={[2.1, 5.4]} />
                        <meshBasicMaterial map={windowTex} transparent />
                    </mesh>
                    <mesh position={[-4.5, 1.5, 0]} rotation={[0, 0, -0.5]}>
                        <planeGeometry args={[5.5, 4.2]} />
                        <meshBasicMaterial
                            color="#1d4ed8"
                            transparent
                            opacity={0.05}
                            side={THREE.DoubleSide}
                            blending={THREE.AdditiveBlending}
                            depthWrite={false}
                        />
                    </mesh>

                    <mesh position={[7.45, 2.8, 0]} rotation={[0, -Math.PI / 2, 0]}>
                        <planeGeometry args={[2.1, 5.4]} />
                        <meshBasicMaterial map={windowTex} transparent />
                    </mesh>
                    <mesh position={[4.5, 1.5, 0]} rotation={[0, 0, 0.5]}>
                        <planeGeometry args={[5.5, 4.2]} />
                        <meshBasicMaterial
                            color="#1d4ed8"
                            transparent
                            opacity={0.05}
                            side={THREE.DoubleSide}
                            blending={THREE.AdditiveBlending}
                            depthWrite={false}
                        />
                    </mesh>
                </group>
            ))}

            <mesh position={[0, 3.2, -16]}>
                <planeGeometry args={[18, 15]} />
                <meshStandardMaterial map={stoneTex} color="#1c1917" roughness={0.9} />
            </mesh>
            <mesh position={[0, 4.2, -15.8]}>
                <planeGeometry args={[7.2, 7.2]} />
                <meshBasicMaterial map={roseTex} transparent />
            </mesh>

            {bannerPlacements.map((b, i) => (
                <Float key={i} speed={1.2} rotationIntensity={0.04} floatIntensity={0.08}>
                    <group position={[b.x, 4.4, b.z]}>
                        <mesh position={[0, 1.55, 0]} rotation={[0, 0, Math.PI / 2]}>
                            <cylinderGeometry args={[0.03, 0.03, 1.45, 8]} />
                            <meshStandardMaterial color="#292524" metalness={0.8} roughness={0.4} />
                        </mesh>
                        <mesh>
                            <planeGeometry args={[1.25, 3.1]} />
                            <meshStandardMaterial
                                map={b.tex}
                                transparent
                                side={THREE.DoubleSide}
                                roughness={0.65}
                            />
                        </mesh>
                    </group>
                </Float>
            ))}

            {candles.map((c) => (
                <Float key={c.id} speed={c.speed} floatIntensity={0.55} rotationIntensity={0.08}>
                    <group position={c.pos}>
                        <mesh>
                            <cylinderGeometry args={[0.04, 0.04, 0.48, 8]} />
                            <meshStandardMaterial color="#f5f5f4" />
                        </mesh>
                        <mesh position={[0, 0.3, 0]}>
                            <sphereGeometry args={[0.055, 8, 8]} />
                            <meshBasicMaterial color="#fde047" toneMapped={false} />
                        </mesh>
                    </group>
                </Float>
            ))}
        </group>
    );
}

// Caméra avec vraie sensation de marche dans l'allée et arrêt en gros plan devant la Coupe
function CameraRig({ screen, isBurningRed }) {
    const { camera, pointer, size } = useThree();
    const isDesktop = size.width >= 1024;
    const targetPos = useMemo(() => new THREE.Vector3(), []);
    const targetLookAt = useMemo(() => new THREE.Vector3(), []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        // Distance restante jusqu'à la cible pour ajouter un léger pas de marche pendant le trajet
        const distToTarget = camera.position.distanceTo(targetPos);
        const walkBob = distToTarget > 0.6 ? Math.sin(t * 9) * 0.06 : 0;

        if (screen === 'landing') {
            // Entrée de la Grande Salle (z = 21.5)
            targetPos.set(pointer.x * 0.8, 1.45 + pointer.y * 0.3 + walkBob, 21.5);
            targetLookAt.set(0, 0.65, 0);
        } else if (isBurningRed) {
            // Gros plan très proche sur la Coupe embrasée (z = 1.85)
            targetPos.set(isDesktop ? -0.65 : pointer.x * 0.2, 0.95 + walkBob, 1.85);
            targetLookAt.set(isDesktop ? -0.6 : 0, 0.35, 0);
        } else {
            // Arrêt tout près au bord de la Ligne d'Âge (z = 2.35 sur PC, 2.9 sur mobile)
            targetPos.set(
                isDesktop ? -0.82 + pointer.x * 0.2 : pointer.x * 0.25,
                1.05 + pointer.y * 0.18 + walkBob,
                isDesktop ? 2.35 : 2.95
            );
            targetLookAt.set(isDesktop ? -0.72 : 0, isDesktop ? 0.3 : -0.25, 0);
        }

        // Avancée dynamique le long de l'allée centrale
        camera.position.lerp(targetPos, 0.042);
        camera.lookAt(targetLookAt);
    });

    return null;
}

export default function GreatHall3D({ screen = 'landing', isBurningRed = false, throwCount = 0 }) {
    const { stoneTex, windowTex, roseTex, houseBanners, runeRingTex } = useHogwartsTextures();

    return (
        <div className="fixed inset-0 -z-10 pointer-events-none">
            <Canvas camera={{ position: [0, 1.45, 21.5], fov: 46 }} dpr={[1, 2]}>
                <color attach="background" args={['#090807']} />
                <fog attach="fog" args={['#090807', 12, 40]} />

                <ambientLight intensity={0.85} color="#78716c" />
                <hemisphereLight skyColor="#38bdf8" groundColor="#1c1917" intensity={0.7} />
                <directionalLight position={[4, 12, 10]} intensity={1.15} color="#fde68a" />

                <CameraRig screen={screen} isBurningRed={isBurningRed} />
                <GreatHallArchitecture
                    stoneTex={stoneTex}
                    windowTex={windowTex}
                    roseTex={roseTex}
                    houseBanners={houseBanners}
                />
                <GobletAndFire
                    isBurningRed={isBurningRed}
                    throwCount={throwCount}
                    stoneTex={stoneTex}
                    runeRingTex={runeRingTex}
                />

                <Sparkles
                    count={140}
                    scale={[12, 7, 26]}
                    size={isBurningRed ? 5 : 2.6}
                    speed={isBurningRed ? 1.8 : 0.4}
                    color={isBurningRed ? '#fca5a5' : '#fde68a'}
                />

                <EffectComposer disableNormalPass>
                    <Bloom luminanceThreshold={0.92} mipmapBlur intensity={isBurningRed ? 1.1 : 0.7} />
                    <Vignette eskil={false} offset={0.25} darkness={0.5} />
                </EffectComposer>
            </Canvas>
        </div>
    );
}