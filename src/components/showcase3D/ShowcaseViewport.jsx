
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  OrbitControls,
  Float,
} from "@react-three/drei";

import { Compass, Move3D } from "lucide-react";

function Tower({ position = [0, 0, 0], scale = 1 }) {
  const floors = Array.from({ length: 15 }, (_, index) => index);
  const windowColumns = Array.from({ length: 5 }, (_, index) => index);
  const sideWindows = Array.from({ length: 3 }, (_, index) => index);

  const floorHeight = 0.68;
  const towerWidth = 3.8;
  const towerDepth = 2.8;

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 5.1, 0]}>
        <boxGeometry args={[towerWidth, 10.2, towerDepth]} />
        <meshStandardMaterial color="#D9D6CD" roughness={0.75} />
      </mesh>

      {floors.map((floor) => {
        const y = 0.65 + floor * floorHeight;

        return (
          <group key={floor} position={[0, y, 0]}>
            <mesh position={[0, 0.28, -1.42]}>
              <boxGeometry args={[3.8, 0.06, 0.08]} />
              <meshStandardMaterial color="#B98255" />
            </mesh>

            {windowColumns.map((column) => (
              <group
                key={column}
                position={[-1.48 + column * 0.74, 0, 0]}
              >
                <mesh position={[0, 0, -1.415]}>
                  <boxGeometry args={[0.62, 0.46, 0.035]} />
                  <meshPhysicalMaterial
                    color="#315C5A"
                    metalness={0.55}
                    roughness={0.16}
                    clearcoat={1}
                  />
                </mesh>

                <mesh position={[0, 0, -1.445]}>
                  <boxGeometry args={[0.035, 0.5, 0.035]} />
                  <meshStandardMaterial color="#D8D4CA" />
                </mesh>
              </group>
            ))}

            <mesh position={[0, -0.12, -1.7]}>
              <boxGeometry args={[3.95, 0.1, 0.62]} />
              <meshStandardMaterial color="#E7E1D5" roughness={0.7} />
            </mesh>

            <mesh position={[0, 0.12, -2]}>
              <boxGeometry args={[3.78, 0.38, 0.035]} />
              <meshPhysicalMaterial
                color="#A8C3C1"
                transparent
                opacity={0.48}
                roughness={0.12}
                metalness={0.3}
              />
            </mesh>

            <mesh position={[0, 0.32, -2]}>
              <boxGeometry args={[3.85, 0.035, 0.06]} />
              <meshStandardMaterial color="#B98255" />
            </mesh>
          </group>
        );
      })}

      {floors.map((floor) =>
        sideWindows.map((column) => (
          <mesh
            key={`${floor}-${column}`}
            position={[
              1.925,
              0.95 + floor * floorHeight,
              -0.85 + column * 0.85,
            ]}
          >
            <boxGeometry args={[0.035, 0.48, 0.7]} />
            <meshPhysicalMaterial
              color="#315C5A"
              metalness={0.55}
              roughness={0.18}
            />
          </mesh>
        ))
      )}

      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.88, 5.1, -1.42]}>
            <boxGeometry args={[0.13, 10.3, 0.13]} />
            <meshStandardMaterial color="#F0EDE5" />
          </mesh>

          <mesh position={[side * 1.88, 5.1, 1.42]}>
            <boxGeometry args={[0.13, 10.3, 0.13]} />
            <meshStandardMaterial color="#F0EDE5" />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 10.35, 0]}>
        <boxGeometry args={[4.05, 0.3, 3.05]} />
        <meshStandardMaterial color="#F0EDE5" />
      </mesh>

      <mesh position={[0, 10.62, 0]}>
        <boxGeometry args={[2.7, 0.25, 2.1]} />
        <meshStandardMaterial color="#183D32" />
      </mesh>

      {[-0.85, 0, 0.85].map((x) => (
        <mesh key={x} position={[x, 11.15, 0]}>
          <boxGeometry args={[0.09, 0.9, 0.09]} />
          <meshStandardMaterial color="#B98255" />
        </mesh>
      ))}

      <mesh position={[0, 11.62, 0]}>
        <boxGeometry args={[2.1, 0.1, 1.8]} />
        <meshStandardMaterial color="#B98255" />
      </mesh>

      <mesh position={[0, 0.55, -1.48]}>
        <boxGeometry args={[1.2, 1.2, 0.08]} />
        <meshPhysicalMaterial
          color="#244B48"
          metalness={0.55}
          roughness={0.15}
        />
      </mesh>

      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[4.3, 0.3, 3.3]} />
        <meshStandardMaterial color="#183D32" />
      </mesh>
    </group>
  );
}

function BuildingModel() {
  const modelRef = useRef(null);

  useFrame(({ clock }) => {
    if (!modelRef.current) return;

    modelRef.current.position.y =
      -2.5 + Math.sin(clock.elapsedTime * 0.65) * 0.08;
  });

  return (
    <Float speed={0.5} rotationIntensity={0.015} floatIntensity={0.08}>
      <group ref={modelRef}>
        <Tower position={[0, 0, 0]} scale={1} />
        <Tower position={[-4.2, 0, -1.5]} scale={0.78} />
        <Tower position={[4.2, 0, -1.5]} scale={0.82} />

        <mesh
          position={[0, 0.2, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[8.5, 64]} />
          <meshStandardMaterial color="#254B3D" roughness={0.95} />
        </mesh>

        {Array.from({ length: 16 }, (_, index) => {
          const angle = (index / 16) * Math.PI * 2;
          const x = Math.cos(angle) * 7;
          const z = Math.sin(angle) * 7;

          return (
            <group key={index} position={[x, 0, z]}>
              <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry args={[0.09, 0.15, 1.3, 8]} />
                <meshStandardMaterial color="#72513C" />
              </mesh>

              <mesh position={[0, 1.55, 0]}>
                <sphereGeometry args={[0.65, 16, 16]} />
                <meshStandardMaterial
                  color="#315F47"
                  roughness={1}
                />
              </mesh>
            </group>
          );
        })}

        <mesh
          position={[0, 0.22, 5]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[4, 7]} />
          <meshStandardMaterial color="#777B74" roughness={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.3} />

      <directionalLight
        position={[8, 12, 8]}
        intensity={2.2}
        castShadow
      />

      <pointLight
        position={[-6, 5, -5]}
        intensity={1.5}
        color="#B98255"
      />

      <Suspense fallback={null}>
        <BuildingModel />

        <ContactShadows
          position={[0, -2.35, 0]}
          opacity={0.45}
          scale={18}
          blur={2.5}
          far={10}
        />
      </Suspense>

      <OrbitControls
        makeDefault
        autoRotate
        autoRotateSpeed={0.55}
        enablePan={false}
        enableZoom
        minDistance={10}
        maxDistance={24}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  );
}

function ShowcaseViewport({ phaseBadge = "PHASE I & II" }) {
  return (
    <div className="relative flex min-h-[400px] w-full flex-col overflow-hidden rounded-[26px] border border-accent/45 bg-slate-950 shadow-2xl sm:h-[480px] lg:h-[540px]">
      <div className="absolute inset-0">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{
            position: [13, 9, 15],
            fov: 36,
          }}
        >
          <color attach="background" args={["#101418"]} />
          <Scene />
        </Canvas>
      </div>

      <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-slate-950/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live 3D Experience
        </span>

        <span className="rounded-full border border-white/15 bg-slate-950/75 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
          {phaseBadge}
        </span>
      </div>

      <div className="pointer-events-none relative z-10 mt-auto flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-white backdrop-blur-md">
          <Compass size={15} className="text-accent" />
          <span className="text-xs font-medium">
            Interactive Architecture
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/80 px-3.5 py-2 text-[11px] text-white/80 backdrop-blur-md">
          <Move3D size={14} className="text-accent" />
          Drag to Explore
        </div>
      </div>
    </div>
  );
}

export default ShowcaseViewport;
