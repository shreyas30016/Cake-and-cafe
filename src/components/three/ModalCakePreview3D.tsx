import { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Rotate3d } from 'lucide-react';
import type { CakeWeightId } from '../../data/builder';
import { CakeMesh, type CakeVisualId } from './CakeMesh';
import { WebGLErrorBoundary, canRenderWebGL } from './webglSupport';

export interface ModalCakePreview3DProps {
  cakeId: string;
  weight: CakeWeightId | null;
  message: string;
  fallback: React.ReactNode;
}

function mapCakeVariant(id: string): CakeVisualId {
  if (
    id === 'red-velvet' ||
    id === 'chocolate-truffle' ||
    id === 'butterscotch' ||
    id === 'birthday' ||
    id === 'vehicle-theme'
  ) {
    return id;
  }
  return 'birthday';
}

export function ModalCakePreview3D({
  cakeId,
  weight,
  message,
  fallback,
}: ModalCakePreview3DProps) {
  const dragVelocityRef = useRef(0);
  const pointerTiltRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastClientXRef = useRef(0);
  const [contextFailed, setContextFailed] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (contextFailed || !canRenderWebGL()) {
    return <>{fallback}</>;
  }

  const effectiveWeight: CakeWeightId = weight ?? '1';

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div
        className="relative w-full h-[200px] sm:h-[220px] rounded-lg overflow-hidden border border-cream-border cursor-grab active:cursor-grabbing select-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, #3A2821 0%, #1E1512 100%)',
        }}
        aria-label="Live 3D cake customization preview"
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          lastClientXRef.current = e.clientX;
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            pointerTiltRef.current = {
              x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
              y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
            };
          }
          if (isDraggingRef.current) {
            const dx = e.clientX - lastClientXRef.current;
            lastClientXRef.current = e.clientX;
            dragVelocityRef.current = dx * 0.014;
          }
        }}
        onPointerUp={() => {
          isDraggingRef.current = false;
        }}
        onPointerLeave={() => {
          isDraggingRef.current = false;
          pointerTiltRef.current = { x: 0, y: 0 };
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          camera={{ position: [0, 2.35, 6.2], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (evt) => {
                evt.preventDefault();
                setContextFailed(true);
              },
              { once: true }
            );
          }}
        >
          <ambientLight color="#FFF2DE" intensity={1.0} />
          <directionalLight position={[4, 6, 4.5]} color="#FFF7EC" intensity={2.1} />
          <directionalLight position={[-4.5, 3, -3]} color="#FF6A1A" intensity={1.3} />

          <CakeMesh
            variant={mapCakeVariant(cakeId)}
            weight={effectiveWeight}
            message={message}
            reducedMotion={reducedMotion}
            dragVelocityRef={dragVelocityRef}
            pointerTiltRef={pointerTiltRef}
          />
        </Canvas>

        <div
          aria-hidden="true"
          style={{ backgroundColor: 'rgba(30, 21, 18, 0.78)' }}
          className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-dark-border px-2.5 py-1 text-[12px] font-label text-cream"
        >
          <Rotate3d className="w-3.5 h-3.5 text-brand-orange" />
          <span>{effectiveWeight} kg 3D</span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
