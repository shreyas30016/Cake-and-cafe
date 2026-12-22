import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CakeWeightId } from '../../data/builder';
import {
  createPlaqueTexture,
  getButtercreamMaps,
  getContactShadowMap,
  getGoldBoardMap,
} from './cakeTextures';

export type CakeVisualId =
  | 'hero'
  | 'red-velvet'
  | 'chocolate-truffle'
  | 'butterscotch'
  | 'birthday'
  | 'vehicle-theme';

interface CakeThemePalette {
  frosting: string;
  secondaryBand: string;
  drip: string;
  rosette: string;
  cherry: string;
  macaronA: string;
  macaronB: string;
  plaqueBg: string;
  plaqueText: string;
  plaqueBorder: string;
}

const CAKE_PALETTES: Record<CakeVisualId, CakeThemePalette> = {
  hero: {
    frosting: '#FFF2E0',
    secondaryBand: '#FFE5C8',
    drip: '#FF5A00',
    rosette: '#FFF7EC',
    cherry: '#7D0B1D',
    macaronA: '#FF6B1A',
    macaronB: '#F5DFC2',
    plaqueBg: '#2A1812',
    plaqueText: '#FFF4E8',
    plaqueBorder: '#FF7A2F',
  },
  birthday: {
    frosting: '#FFF2E0',
    secondaryBand: '#FFE3BF',
    drip: '#FF5A00',
    rosette: '#FFF8EF',
    cherry: '#8C0D22',
    macaronA: '#FF7828',
    macaronB: '#F5D6B3',
    plaqueBg: '#2A1812',
    plaqueText: '#FFF4E8',
    plaqueBorder: '#FF7A2F',
  },
  'red-velvet': {
    frosting: '#FFF6EB',
    secondaryBand: '#981B29',
    drip: '#8D1624',
    rosette: '#FFF9F0',
    cherry: '#6E0A16',
    macaronA: '#A61F2E',
    macaronB: '#F7E7D5',
    plaqueBg: '#7A111D',
    plaqueText: '#FFF6EB',
    plaqueBorder: '#F7E7D5',
  },
  'chocolate-truffle': {
    frosting: '#331B14',
    secondaryBand: '#24110C',
    drip: '#170B08',
    rosette: '#42231A',
    cherry: '#6E0A16',
    macaronA: '#543025',
    macaronB: '#D9A76A',
    plaqueBg: '#1E100C',
    plaqueText: '#F5E0C3',
    plaqueBorder: '#C78F4D',
  },
  butterscotch: {
    frosting: '#F7E2C2',
    secondaryBand: '#DFB06E',
    drip: '#C86D14',
    rosette: '#FFF1DB',
    cherry: '#9C4B12',
    macaronA: '#D98228',
    macaronB: '#FFE7C2',
    plaqueBg: '#3D2314',
    plaqueText: '#FFF1DB',
    plaqueBorder: '#E5953A',
  },
  'vehicle-theme': {
    frosting: '#F3ECE4',
    secondaryBand: '#2A2220',
    drip: '#362D2A',
    rosette: '#E8DDD2',
    cherry: '#FF5A00',
    macaronA: '#2A2220',
    macaronB: '#D97236',
    plaqueBg: '#1E1816',
    plaqueText: '#FFF4E8',
    plaqueBorder: '#FF5A00',
  },
};

function buildRoundedTierGeometry(radius: number, height: number, radialSegs = 48): THREE.LatheGeometry {
  const bevel = Math.min(0.085, radius * 0.08);
  const points = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(radius - 0.02, 0),
    new THREE.Vector2(radius, 0.03),
    new THREE.Vector2(radius, height - bevel),
    new THREE.Vector2(radius - bevel * 0.35, height - bevel * 0.35),
    new THREE.Vector2(radius - bevel, height),
    new THREE.Vector2(0, height),
  ];
  return new THREE.LatheGeometry(points, radialSegs);
}

interface DripSpec {
  angle: number;
  length: number;
  radius: number;
}

const DRIP_PATTERN: DripSpec[] = [
  { angle: 0.0, length: 0.36, radius: 0.042 },
  { angle: 0.42, length: 0.22, radius: 0.033 },
  { angle: 0.88, length: 0.44, radius: 0.046 },
  { angle: 1.32, length: 0.28, radius: 0.037 },
  { angle: 1.76, length: 0.19, radius: 0.032 },
  { angle: 2.15, length: 0.41, radius: 0.044 },
  { angle: 2.64, length: 0.27, radius: 0.036 },
  { angle: 3.1, length: 0.38, radius: 0.042 },
  { angle: 3.58, length: 0.21, radius: 0.034 },
  { angle: 4.02, length: 0.45, radius: 0.047 },
  { angle: 4.48, length: 0.26, radius: 0.036 },
  { angle: 4.92, length: 0.34, radius: 0.04 },
  { angle: 5.38, length: 0.2, radius: 0.032 },
  { angle: 5.84, length: 0.39, radius: 0.043 },
];

interface CakeTierProps {
  radius: number;
  height: number;
  yOffset: number;
  palette: CakeThemePalette;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  includeBand?: boolean;
  includeDrips?: boolean;
}

function CakeTier({
  radius,
  height,
  yOffset,
  palette,
  bumpMap,
  roughnessMap,
  includeBand = false,
  includeDrips = true,
}: CakeTierProps) {
  const tierGeo = useMemo(() => buildRoundedTierGeometry(radius, height), [radius, height]);

  useEffect(() => {
    return () => tierGeo.dispose();
  }, [tierGeo]);

  return (
    <group position={[0, yOffset, 0]}>
      {/* Main sculpted frosting tier */}
      <mesh geometry={tierGeo}>
        <meshStandardMaterial
          color={palette.frosting}
          bumpMap={bumpMap}
          bumpScale={0.016}
          roughnessMap={roughnessMap}
          roughness={0.78}
          metalness={0.02}
        />
      </mesh>

      {/* Optional base decorative accent band (e.g. Red Velvet crumb skirt or tire track motif) */}
      {includeBand && (
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[radius + 0.014, radius + 0.014, 0.16, 48, 1, true]} />
          <meshStandardMaterial
            color={palette.secondaryBand}
            bumpMap={bumpMap}
            bumpScale={0.024}
            roughness={0.86}
          />
        </mesh>
      )}

      {/* Hand-piped cream pearls along bottom base of tier */}
      {Array.from({ length: 18 }).map((_, i) => {
        const theta = (i / 18) * Math.PI * 2;
        const r = radius + 0.02;
        return (
          <mesh
            key={`pearl-${i}`}
            position={[Math.cos(theta) * r, 0.036, Math.sin(theta) * r]}
          >
            <sphereGeometry args={[0.044, 12, 10]} />
            <meshStandardMaterial color={palette.rosette} roughness={0.68} />
          </mesh>
        );
      })}

      {/* Irregular handmade caramel / ganache drip collar + teardrops */}
      {includeDrips && (
        <group position={[0, height - 0.02, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
            <torusGeometry args={[radius - 0.04, 0.048, 14, 48]} />
            <meshPhysicalMaterial
              color={palette.drip}
              roughness={0.18}
              metalness={0.04}
              clearcoat={0.92}
              clearcoatRoughness={0.14}
            />
          </mesh>
          <mesh position={[0, 0.025, 0]}>
            <cylinderGeometry args={[radius - 0.06, radius - 0.06, 0.02, 40]} />
            <meshPhysicalMaterial
              color={palette.drip}
              roughness={0.18}
              clearcoat={0.92}
              clearcoatRoughness={0.14}
            />
          </mesh>

          {DRIP_PATTERN.map((drip, idx) => {
            const x = Math.cos(drip.angle) * (radius - 0.008);
            const z = Math.sin(drip.angle) * (radius - 0.008);
            const clampedLen = Math.min(drip.length, height * 0.62);
            return (
              <group key={`drip-${idx}`} position={[x, 0, z]}>
                <mesh position={[0, -clampedLen / 2, 0]}>
                  <cylinderGeometry args={[drip.radius * 0.65, drip.radius * 0.85, clampedLen, 10]} />
                  <meshPhysicalMaterial
                    color={palette.drip}
                    roughness={0.18}
                    clearcoat={0.92}
                    clearcoatRoughness={0.14}
                  />
                </mesh>
                <mesh position={[0, -clampedLen, 0]}>
                  <sphereGeometry args={[drip.radius * 0.96, 12, 10]} />
                  <meshPhysicalMaterial
                    color={palette.drip}
                    roughness={0.18}
                    clearcoat={0.92}
                    clearcoatRoughness={0.14}
                  />
                </mesh>
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
}

function PipedRosette({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.032, 0]}>
        <torusGeometry args={[0.072, 0.034, 12, 22]} />
        <meshStandardMaterial color={color} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.072, 0]}>
        <coneGeometry args={[0.056, 0.08, 12]} />
        <meshStandardMaterial color={color} roughness={0.62} />
      </mesh>
    </group>
  );
}

function MacaronTopper({
  position,
  rotation,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.11, 0.115, 0.042, 24]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.105, 0.105, 0.026, 24]} />
        <meshStandardMaterial color="#FFF5EA" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.084, 0]}>
        <cylinderGeometry args={[0.108, 0.112, 0.042, 24]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
    </group>
  );
}

function OffRoadTopper({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0, -0.35, 0]}>
      {/* Stylized minimalist off-road cake topper silhouette */}
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[0.48, 0.16, 0.28]} />
        <meshStandardMaterial color="#231F20" roughness={0.35} metalness={0.45} />
      </mesh>
      <mesh position={[-0.04, 0.24, 0]}>
        <boxGeometry args={[0.26, 0.11, 0.24]} />
        <meshStandardMaterial color="#322C2A" roughness={0.3} metalness={0.35} />
      </mesh>
      {/* Bumper & grill accent */}
      <mesh position={[0.245, 0.11, 0]}>
        <boxGeometry args={[0.025, 0.06, 0.22]} />
        <meshStandardMaterial color="#FF5A00" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* 4 matte black wheels */}
      {[
        [-0.15, 0.075, 0.14],
        [0.15, 0.075, 0.14],
        [-0.15, 0.075, -0.14],
        [0.15, 0.075, -0.14],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.075, 0.075, 0.055, 16]} />
          <meshStandardMaterial color="#141110" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

export interface CakeMeshProps {
  variant?: CakeVisualId;
  weight?: CakeWeightId;
  message?: string;
  reducedMotion?: boolean;
  dragVelocityRef?: React.MutableRefObject<number>;
  pointerTiltRef?: React.MutableRefObject<{ x: number; y: number }>;
  onFirstInteract?: () => void;
}

export function CakeMesh({
  variant = 'hero',
  weight = '2',
  message = '',
  reducedMotion = false,
  dragVelocityRef,
  pointerTiltRef,
}: CakeMeshProps) {
  const rootRef = useRef<THREE.Group>(null);
  const palette = CAKE_PALETTES[variant];
  const { bumpMap, roughnessMap } = useMemo(() => getButtercreamMaps(), []);
  const goldMap = useMemo(() => getGoldBoardMap(), []);
  const shadowMap = useMemo(() => getContactShadowMap(), []);

  const hasCustomMessage = message.trim().length > 0;
  const plaqueTex = useMemo(() => {
    if (!hasCustomMessage) return null;
    return createPlaqueTexture(
      message,
      palette.plaqueBg,
      palette.plaqueText,
      palette.plaqueBorder
    );
  }, [hasCustomMessage, message, palette.plaqueBg, palette.plaqueText, palette.plaqueBorder]);

  useEffect(() => {
    return () => {
      plaqueTex?.dispose();
    };
  }, [plaqueTex]);

  // Tier proportions driven cleanly by chosen weight (hero always showcases rich 2-tier)
  const isTwoTier = variant === 'hero' || weight === '2';
  const bottomRadius = weight === '0.5' && variant !== 'hero' ? 0.92 : 1.18;
  const bottomHeight = weight === '0.5' && variant !== 'hero' ? 0.66 : 0.8;
  const topRadius = 0.82;
  const topHeight = 0.68;

  const crownY = isTwoTier ? bottomHeight + topHeight : bottomHeight;
  const crownRadius = isTwoTier ? topRadius : bottomRadius;

  useFrame((_, rawDelta) => {
    const group = rootRef.current;
    if (!group || reducedMotion) return;

    const delta = Math.min(rawDelta, 0.05);
    let spinDelta = 0.24 * delta;

    if (dragVelocityRef && Math.abs(dragVelocityRef.current) > 0.0005) {
      spinDelta += dragVelocityRef.current;
      dragVelocityRef.current *= Math.pow(0.06, delta);
    }

    group.rotation.y += spinDelta;

    if (pointerTiltRef) {
      const targetRotX = THREE.MathUtils.clamp(pointerTiltRef.current.y * 0.14, -0.16, 0.16);
      const targetRotZ = THREE.MathUtils.clamp(-pointerTiltRef.current.x * 0.08, -0.1, 0.1);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 5 * delta);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotZ, 5 * delta);
    }
  });

  const boardRadius = bottomRadius + 0.34;
  const rosetteCount = isTwoTier ? 6 : 8;

  return (
    <group position={[0, -0.62, 0]}>
      {/* Soft radial contact shadow anchored directly below gold board */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[boardRadius * 2.55, boardRadius * 2.55]} />
        <meshBasicMaterial map={shadowMap} transparent opacity={0.95} depthWrite={false} />
      </mesh>

      <group ref={rootRef}>
        {/* Brushed gold cake board & espresso wooden pedestal */}
        <mesh position={[0, 0.025, 0]}>
          <cylinderGeometry args={[boardRadius, boardRadius + 0.02, 0.05, 56]} />
          <meshStandardMaterial map={goldMap} metalness={0.68} roughness={0.3} />
        </mesh>

        {/* Bottom Tier */}
        <CakeTier
          radius={bottomRadius}
          height={bottomHeight}
          yOffset={0.05}
          palette={palette}
          bumpMap={bumpMap}
          roughnessMap={roughnessMap}
          includeBand={variant === 'red-velvet' || variant === 'vehicle-theme'}
          includeDrips
        />

        {/* Top Tier (when hero or 2 kg selected) */}
        {isTwoTier && (
          <CakeTier
            radius={topRadius}
            height={topHeight}
            yOffset={0.05 + bottomHeight}
            palette={palette}
            bumpMap={bumpMap}
            roughnessMap={roughnessMap}
            includeBand={variant === 'red-velvet'}
            includeDrips
          />
        )}

        {/* Piped Cream Rosettes + Glossy Cherries on the Top Crown */}
        <group position={[0, 0.05 + crownY, 0]}>
          {Array.from({ length: rosetteCount }).map((_, idx) => {
            const angle = (idx / rosetteCount) * Math.PI * 2;
            const ringR = crownRadius * 0.66;
            const x = Math.cos(angle) * ringR;
            const z = Math.sin(angle) * ringR;
            return (
              <group key={`crown-${idx}`}>
                <PipedRosette position={[x, 0, z]} color={palette.rosette} scale={0.92} />
                {idx % 2 === 0 && (
                  <mesh position={[x * 0.88, 0.145, z * 0.88]}>
                    <sphereGeometry args={[0.068, 16, 12]} />
                    <meshPhysicalMaterial
                      color={palette.cherry}
                      roughness={0.14}
                      clearcoat={1}
                      clearcoatRoughness={0.08}
                    />
                  </mesh>
                )}
              </group>
            );
          })}

          {/* Artisanal Hero Toppers: French Macarons (or Off-Road Vehicle on vehicle-theme) */}
          {variant === 'vehicle-theme' ? (
            <OffRoadTopper position={[0, 0.02, hasCustomMessage ? -0.14 : 0]} />
          ) : (
            <group>
              <MacaronTopper
                position={[-0.17, 0.02, -0.08]}
                rotation={[0.32, 0.55, 0.22]}
                color={palette.macaronA}
              />
              <MacaronTopper
                position={[0.18, 0.015, -0.12]}
                rotation={[-0.25, -0.7, -0.18]}
                color={palette.macaronB}
              />
            </group>
          )}

          {/* Custom Chocolate Plaque showing customer's live cake message */}
          {plaqueTex && (
            <group position={[0, 0.16, crownRadius * 0.16]} rotation={[-0.56, 0, 0]}>
              <mesh>
                <boxGeometry args={[1.08, 0.52, 0.036]} />
                <meshStandardMaterial color={palette.plaqueBg} roughness={0.38} />
              </mesh>
              <mesh position={[0, 0, 0.019]}>
                <planeGeometry args={[1.04, 0.48]} />
                <meshBasicMaterial map={plaqueTex} />
              </mesh>
            </group>
          )}
        </group>

        {/* Subtle shoulder macarons / cherries resting on bottom ledge when 2 tiers */}
        {isTwoTier && (
          <group position={[0, 0.05 + bottomHeight, 0]}>
            <MacaronTopper
              position={[bottomRadius - 0.19, 0.01, 0.28]}
              rotation={[0.25, 0.4, -0.15]}
              color={palette.macaronA}
            />
            <mesh position={[-(bottomRadius - 0.18), 0.068, -0.24]}>
              <sphereGeometry args={[0.072, 16, 12]} />
              <meshPhysicalMaterial
                color={palette.cherry}
                roughness={0.14}
                clearcoat={1}
                clearcoatRoughness={0.08}
              />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
}
