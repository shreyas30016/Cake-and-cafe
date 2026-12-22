import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Rotate3d } from 'lucide-react';
import { CakeMesh } from './CakeMesh';
import { WebGLErrorBoundary, canRenderWebGL } from './webglSupport';

export interface HeroCakeCanvasProps {
  fallback: ReactNode;
}

export function HeroCakeCanvas({ fallback }: HeroCakeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragVelocityRef = useRef(0);
  const pointerTiltRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastClientXRef = useRef(0);

  const [inView, setInView] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [contextFailed, setContextFailed] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const webglReady = !contextFailed && canRenderWebGL();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglReady) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div
        ref={containerRef}
        className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
        aria-label="Interactive 3D celebration cake showcase"
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          lastClientXRef.current = e.clientX;
          if (!hasInteracted) setHasInteracted(true);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
            pointerTiltRef.current = { x: nx, y: ny };
          }
          if (isDraggingRef.current) {
            const dx = e.clientX - lastClientXRef.current;
            lastClientXRef.current = e.clientX;
            dragVelocityRef.current = dx * 0.012;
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
          frameloop={inView && !reducedMotion ? 'always' : 'demand'}
          camera={{ position: [0, 2.3, 6.7], fov: 33 }}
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
          <ambientLight color="#FFF0DC" intensity={0.95} />
          <directionalLight position={[4, 6, 4.5]} color="#FFF6E8" intensity={2.15} />
          <directionalLight position={[-4.5, 3, -3]} color="#FF6A1A" intensity={1.35} />
          <pointLight position={[0, 1.2, 4]} color="#FFE3BA" intensity={1.8} distance={10} decay={2} />

          <CakeMesh
            variant="hero"
            weight="2"
            reducedMotion={reducedMotion}
            dragVelocityRef={dragVelocityRef}
            pointerTiltRef={pointerTiltRef}
          />
        </Canvas>

        {/* Subtle non-intrusive 3D indicator badge that hides on first drag */}
        {!hasInteracted && !reducedMotion && (
          <div
            aria-hidden="true"
            style={{ backgroundColor: 'rgba(30, 21, 18, 0.78)' }}
            className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-border text-cream shadow-sm transition-opacity duration-200"
          >
            <Rotate3d className="w-4 h-4 text-brand-orange" />
          </div>
        )}
      </div>
    </WebGLErrorBoundary>
  );
}
