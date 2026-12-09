import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Sky,
  Sparkles,
  Float,
  Environment,
  ContactShadows
} from "@react-three/drei";
import * as THREE from "three";

import Player from "./Player.jsx";

// ОСТРОВ
function Island() {
  return (
    <group position={[0, -1, 0]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[8, 6.5, 2.5, 64, 1]} />
        <meshStandardMaterial
          color="#355d32"
          roughness={1}
        />
      </mesh>

      <mesh position={[0, 1.1, 0]} receiveShadow>
        <cylinderGeometry args={[8, 8, 0.3, 64]} />
        <meshStandardMaterial
          color="#65a94c"
          roughness={0.95}
        />
      </mesh>

      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[6.6, 5.7, 0.8, 64]} />
        <meshStandardMaterial color="#74513b" />
      </mesh>

      <mesh position={[0, -1.4, 0]}>
        <cylinderGeometry args={[5.8, 4.8, 0.8, 64]} />
        <meshStandardMaterial color="#59402e" />
      </mesh>
    </group>
  );
}

// ДЕРЕВЬЯ
function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.16, 0.25, 1.6, 12]} />
        <meshStandardMaterial color="#68432b" />
      </mesh>

      <mesh castShadow position={[0, 2, 0]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial
          color="#287c3d"
          roughness={1}
        />
      </mesh>

      <mesh castShadow position={[0.3, 2.3, 0.1]}>
        <sphereGeometry args={[0.65, 20, 20]} />
        <meshStandardMaterial color="#3d9849" />
      </mesh>

      <mesh castShadow position={[-0.3, 2.45, -0.1]}>
        <sphereGeometry args={[0.55, 20, 20]} />
        <meshStandardMaterial color="#54a94f" />
      </mesh>
    </group>
  );
}

// КАМНИ
function Rock({ position, scale = 1 }) {
  return (
    <mesh
      position={position}
      scale={scale}
      rotation={[0.2, 0.5, 0.1]}
      castShadow
    >
      <dodecahedronGeometry args={[0.6, 1]} />
      <meshStandardMaterial
        color="#858b80"
        roughness={0.95}
      />
    </mesh>
  );
}

// МОНЕТЫ
function Coin({ position, index }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y =
      state.clock.elapsedTime * 2;

    ref.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 2 + index) * 0.15;
  });

  return (
    <Float speed={2} floatIntensity={0.3}>
      <mesh
        ref={ref}
        position={position}
        castShadow
      >
        <cylinderGeometry args={[0.32, 0.32, 0.1, 32]} />

        <meshStandardMaterial
          color="#ffd447"
          metalness={0.8}
          roughness={0.2}
          emissive="#a86b00"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

// ВОДОПАД
function Waterfall() {
  return (
    <group position={[0, -0.2, -6.4]}>
      <mesh>
        <planeGeometry args={[2.5, 4]} />

        <meshPhysicalMaterial
          color="#48bce8"
          transparent
          opacity={0.72}
          roughness={0.15}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Sparkles
        count={35}
        scale={[2.5, 4, 0.5]}
        size={2}
        speed={0.7}
        color="#c4f6ff"
      />
    </group>
  );
}

// ИГРОВОЙ МИР
function World() {
  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[10, 8, 5]}
        inclination={0.5}
        azimuth={0.25}
      />

      <ambientLight intensity={0.7} />

      <directionalLight
        position={[10, 15, 8]}
        intensity={3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <hemisphereLight
        skyColor="#b8e7ff"
        groundColor="#53633a"
        intensity={0.7}
      />

      {/* ОСТРОВ */}
      <Island />

      {/* НАШ ГЛАВНЫЙ ГЕРОЙ */}
      <Player position={[0, 0.25, 2.5]} />

      {/* ДЕРЕВЬЯ */}
      <Tree position={[-3, 0.1, -2]} scale={1.2} />
      <Tree position={[3, 0.1, -2.5]} scale={1.1} />
      <Tree position={[-4, 0.1, 1]} scale={0.8} />
      <Tree position={[4, 0.1, 1]} scale={1} />
      <Tree position={[0, 0.1, -4]} scale={1.3} />

      {/* КАМНИ */}
      <Rock position={[-2, 0.4, 2]} scale={1.2} />
      <Rock position={[2.8, 0.4, 1.8]} scale={0.8} />
      <Rock position={[0, 0.4, -3]} scale={1.4} />

      {/* СОКРОВИЩА */}
      <Coin position={[-1, 2.3, 1]} index={1} />
      <Coin position={[0, 2.8, 1]} index={2} />
      <Coin position={[1, 2.3, 1]} index={3} />

      {/* ВОДОПАД */}
      <Waterfall />

      {/* МАГИЧЕСКИЕ ЧАСТИЦЫ */}
      <Sparkles
        count={100}
        scale={[18, 8, 18]}
        size={2}
        speed={0.25}
        color="#fff2b5"
      />

      {/* ТЕНИ */}
      <ContactShadows
        position={[0, 0.15, 0]}
        opacity={0.45}
        scale={18}
        blur={2.5}
        far={8}
      />

      <Environment preset="sunset" />
    </>
  );
}

// ГЛАВНАЯ 3D-СЦЕНА
export default function GameScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [11, 9, 14],
        fov: 42
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance"
      }}
    >
      <World />
    </Canvas>
  );
}
