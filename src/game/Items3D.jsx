import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// =====================================
// МОНЕТА
// =====================================

export function Coin3D({
  position = [0, 1.5, 0],
  scale = 1
}) {
  const coin = useRef();

  useFrame((state, delta) => {
    if (!coin.current) return;

    coin.current.rotation.y += delta * 3.5;
    coin.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.12;
  });

  return (
    <group ref={coin} position={position} scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.12, 32]} />
        <meshStandardMaterial
          color="#FFD21C"
          metalness={0.85}
          roughness={0.2}
          emissive="#A66B00"
          emissiveIntensity={0.25}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.067]}>
        <torusGeometry args={[0.27, 0.035, 8, 32]} />
        <meshStandardMaterial
          color="#FFF3A0"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <pointLight
        color="#FFD21C"
        intensity={0.7}
        distance={2}
      />
    </group>
  );
}

// =====================================
// ГРИБ — УСИЛЕНИЕ
// =====================================

export function Mushroom3D({
  position = [0, 0.6, 0],
  scale = 1
}) {
  const mushroom = useRef();

  useFrame((state) => {
    if (!mushroom.current) return;

    mushroom.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 3) * 0.08;

    mushroom.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 1.5) * 0.12;
  });

  return (
    <group ref={mushroom} position={position} scale={scale}>
      {/* Ножка */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.5, 24]} />
        <meshStandardMaterial
          color="#FFF0C9"
          roughness={0.8}
        />
      </mesh>

      {/* Шляпка */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <sphereGeometry
          args={[0.48, 32, 24]}
          scale={[1.15, 0.65, 1.15]}
        />
        <meshStandardMaterial
          color="#E52B24"
          roughness={0.45}
        />
      </mesh>

      {/* Белые пятна */}
      <mesh position={[0, 0.79, 0.24]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[-0.28, 0.68, 0.12]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.28, 0.68, 0.12]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Глаза */}
      <mesh position={[-0.12, 0.29, 0.25]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      <mesh position={[0.12, 0.29, 0.25]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#171717" />
      </mesh>
    </group>
  );
}

// =====================================
// ЗВЕЗДА — СУПЕР-УСИЛЕНИЕ
// =====================================

function createStarGeometry() {
  const shape = new THREE.Shape();

  const outerRadius = 0.55;
  const innerRadius = 0.25;

  for (let i = 0; i < 10; i++) {
    const radius =
      i % 2 === 0 ? outerRadius : innerRadius;

    const angle = (i * Math.PI) / 5 - Math.PI / 2;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }

  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.15,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.035,
    bevelThickness: 0.035
  });
}

export function Star3D({
  position = [0, 1.5, 0],
  scale = 1
}) {
  const star = useRef();

  const geometry = useMemo(
    () => createStarGeometry(),
    []
  );

  useFrame((state, delta) => {
    if (!star.current) return;

    star.current.rotation.y += delta * 2.8;
    star.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 3) * 0.12;

    star.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 4) * 0.16;
  });

  return (
    <group ref={star} position={position} scale={scale}>
      <mesh
        geometry={geometry}
        castShadow
        rotation={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#FFE52E"
          metalness={0.65}
          roughness={0.2}
          emissive="#FFB000"
          emissiveIntensity={0.45}
        />
      </mesh>

      <pointLight
        color="#FFE52E"
        intensity={1.2}
        distance={3}
      />
    </group>
  );
}
