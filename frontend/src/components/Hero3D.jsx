import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows } from "@react-three/drei";

function Coin({ position, rotationSpeed = 0.5, color = "#FACC15", segments = 48, castShadow = true }) {
  const ref = useRef();
  useFrame((state, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * rotationSpeed;
      ref.current.rotation.x += dt * rotationSpeed * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={position} castShadow={castShadow}>
      <cylinderGeometry args={[0.6, 0.6, 0.08, segments]} />
      <meshStandardMaterial color={color} metalness={1} roughness={0.18} />
    </mesh>
  );
}

function Ring({ position, color = "#E4E4E7", segments = 32, tubular = 64, castShadow = true }) {
  const ref = useRef();
  useFrame((state, dt) => {
    if (ref.current) ref.current.rotation.x += dt * 0.4;
  });
  return (
    <mesh ref={ref} position={position} castShadow={castShadow}>
      <torusGeometry args={[0.55, 0.09, segments, tubular]} />
      <meshStandardMaterial color={color} metalness={1} roughness={0.15} />
    </mesh>
  );
}

function GavelBlock({ position, castShadow = true }) {
  return (
    <group position={position}>
      <mesh castShadow={castShadow}>
        <boxGeometry args={[0.8, 0.4, 0.5]} />
        <meshStandardMaterial color="#09090B" roughness={0.5} />
      </mesh>
      <mesh position={[0.55, 0.35, 0]} rotation={[0, 0, -0.6]} castShadow={castShadow}>
        <cylinderGeometry args={[0.13, 0.13, 0.8, 20]} />
        <meshStandardMaterial color="#71717A" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0.9, 0.65, 0]} rotation={[0, 0, -0.6]} castShadow={castShadow}>
        <cylinderGeometry args={[0.22, 0.22, 0.5, 20]} />
        <meshStandardMaterial color="#71717A" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

function BigCoin({ position, color, castShadow = true }) {
  const ref = useRef();
  useFrame((state, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.4;
      ref.current.rotation.x += dt * 0.12;
    }
  });
  return (
    <mesh ref={ref} position={position} castShadow={castShadow}>
      <cylinderGeometry args={[0.9, 0.9, 0.14, 64]} />
      <meshStandardMaterial color={color} metalness={1} roughness={0.2} />
    </mesh>
  );
}

function useDeviceProfile() {
  const [profile, setProfile] = useState(() => {
    if (typeof window === "undefined") return { mobile: false, reduced: false };
    return {
      mobile: window.matchMedia("(max-width: 767px)").matches,
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    };
  });

  useEffect(() => {
    const mqM = window.matchMedia("(max-width: 767px)");
    const mqR = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setProfile({ mobile: mqM.matches, reduced: mqR.matches });
    mqM.addEventListener?.("change", update);
    mqR.addEventListener?.("change", update);
    return () => {
      mqM.removeEventListener?.("change", update);
      mqR.removeEventListener?.("change", update);
    };
  }, []);

  return profile;
}

export default function Hero3D({ dark = false }) {
  const { mobile, reduced } = useDeviceProfile();

  // Mobile perf tuning: lower DPR, fewer objects, disable shadows & HDR env, simpler geometry
  const dpr = mobile ? [1, 1.25] : [1, 2];
  const enableShadows = !mobile;
  const enableEnv = !mobile;
  const frameloop = reduced ? "demand" : "always";
  const coinSeg = mobile ? 24 : 48;
  const ringSeg = mobile ? 20 : 32;
  const ringTub = mobile ? 32 : 64;
  const knotTub = mobile ? 64 : 128;
  const knotRad = mobile ? 16 : 24;

  return (
    <div className="absolute inset-0" data-testid="hero-3d-canvas">
      <Canvas
        shadows={enableShadows}
        camera={{ position: [0, 0.5, 6], fov: 45 }}
        dpr={dpr}
        frameloop={frameloop}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={dark ? 0.75 : 0.55} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={dark ? 1.4 : 1.2}
            castShadow={enableShadows}
          />
          <directionalLight
            position={[-5, -3, -2]}
            intensity={0.3}
            color="#FACC15"
          />

          <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.9}>
            <Coin position={[2.2, 1.4, 0]} rotationSpeed={0.6} segments={coinSeg} castShadow={enableShadows} />
          </Float>
          <Float speed={1.1} rotationIntensity={0.4} floatIntensity={1.1}>
            <Coin
              position={[3.6, 0.2, -1]}
              rotationSpeed={0.4}
              color={dark ? "#71717A" : "#F4F4F5"}
              segments={coinSeg}
              castShadow={enableShadows}
            />
          </Float>
          {!mobile && (
            <Float speed={1.7} rotationIntensity={0.7} floatIntensity={0.7}>
              <Coin position={[1.4, 2.0, 0.5]} rotationSpeed={0.9} segments={coinSeg} castShadow={enableShadows} />
            </Float>
          )}
          <Float speed={1.0} rotationIntensity={0.4} floatIntensity={0.8}>
            <Ring
              position={[3.8, 1.8, -0.5]}
              color={dark ? "#A1A1AA" : "#E4E4E7"}
              segments={ringSeg}
              tubular={ringTub}
              castShadow={enableShadows}
            />
          </Float>
          <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
            <Ring
              position={[4.0, -0.9, 0.3]}
              color="#FACC15"
              segments={ringSeg}
              tubular={ringTub}
              castShadow={enableShadows}
            />
          </Float>

          <Float speed={0.9} rotationIntensity={0.35} floatIntensity={0.6}>
            <BigCoin position={[2.6, 0.4, 0]} color="#D4AF37" castShadow={enableShadows} />
          </Float>
          <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.7}>
            <BigCoin position={[3.6, -1.4, -0.4]} color="#C0C0C0" castShadow={enableShadows} />
          </Float>

          {!mobile && (
            <Float speed={0.7} rotationIntensity={0.3} floatIntensity={0.6}>
              <Ring
                position={[1.7, -1.6, 0.2]}
                color="#D4AF37"
                segments={ringSeg}
                tubular={ringTub}
                castShadow={enableShadows}
              />
            </Float>
          )}

          {enableShadows && (
            <ContactShadows
              position={[0, -2.2, 0]}
              opacity={dark ? 0.6 : 0.35}
              scale={12}
              blur={2.6}
              far={4}
            />
          )}
          {enableEnv && <Environment preset={dark ? "night" : "city"} />}
        </Suspense>
      </Canvas>
    </div>
  );
}
