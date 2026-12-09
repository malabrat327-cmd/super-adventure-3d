import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ==========================================
// ОБЫЧНЫЙ ПРОТИВНИК
// ==========================================

export function WalkerEnemy({
  position = [0, 0, 0],
  speed = 1.5,
  range = 2
}) {
  const enemy = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();

  useFrame((state) => {
    if (!enemy.current) return;

    const time = state.clock.elapsedTime;

    enemy.current.position.x =
      position[0] + Math.sin(time * speed) * range;

    enemy.current.rotation.y =
      Math.cos(time * speed) > 0 ? 0 : Math.PI;

    const walk = Math.sin(time * speed * 8) * 0.45;

    if (leftLeg.current) {
      leftLeg.current.rotation.x = walk;
    }

    if (rightLeg.current) {
      rightLeg.current.rotation.x = -walk;
    }
  });

  return (
    <group ref={enemy} position={position}>

      {/* ТЕЛО */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <sphereGeometry args={[0.48, 24, 20]} />

        <meshStandardMaterial color="#a85a32" roughness={0.85} />
      </mesh>

      {/* ГОЛОВА */}
      <mesh position={[0, 0.8, 0.05]} castShadow>
        <sphereGeometry args={[0.36, 20, 16]} />

        <meshStandardMaterial color="#bd7545" />
      </mesh>

      {/* ГЛАЗА */}
      <mesh position={[-0.14, 0.84, 0.35]}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.14, 0.84, 0.35]}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* ЗРАЧКИ */}
      <mesh position={[-0.14, 0.84, 0.42]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      <mesh position={[0.14, 0.84, 0.42]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      {/* НОГИ */}
      <group ref={leftLeg} position={[-0.22, 0.18, 0]}>
        <mesh position={[0, -0.1, 0]}>
          <capsuleGeometry args={[0.11, 0.22, 5, 10]} />
          <meshStandardMaterial color="#61351f" />
        </mesh>
      </group>

      <group ref={rightLeg} position={[0.22, 0.18, 0]}>
        <mesh position={[0, -0.1, 0]}>
          <capsuleGeometry args={[0.11, 0.22, 5, 10]} />
          <meshStandardMaterial color="#61351f" />
        </mesh>
      </group>

    </group>
  );
}

// ==========================================
// ЛЕТАЮЩИЙ ПРОТИВНИК
// ==========================================

export function FlyingEnemy({
  position = [0, 4, 0],
  speed = 1.5
}) {
  const enemy = useRef();
  const wings = useRef();

  useFrame((state) => {
    if (!enemy.current) return;

    const time = state.clock.elapsedTime;

    enemy.current.position.y =
      position[1] + Math.sin(time * 2.5) * 0.55;

    enemy.current.position.x =
      position[0] + Math.sin(time * speed) * 2;

    if (wings.current) {
      wings.current.rotation.z =
        Math.sin(time * 15) * 0.7;
    }
  });

  return (
    <group ref={enemy} position={position}>

      {/* ТЕЛО */}
      <mesh castShadow>
        <sphereGeometry args={[0.4, 20, 16]} />
        <meshStandardMaterial color="#8557bb" />
      </mesh>

      {/* КРЫЛЬЯ */}
      <group ref={wings}>

        <mesh position={[-0.55, 0.1, 0]}>
          <sphereGeometry args={[0.45, 12, 12]} />
          <meshStandardMaterial color="#b18be0" />
        </mesh>

        <mesh position={[0.55, 0.1, 0]}>
          <sphereGeometry args={[0.45, 12, 12]} />
          <meshStandardMaterial color="#b18be0" />
        </mesh>

      </group>

      {/* ГЛАЗА */}
      <mesh position={[-0.14, 0.08, 0.33]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.14, 0.08, 0.33]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[-0.14, 0.08, 0.4]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh position={[0.14, 0.08, 0.4]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

    </group>
  );
}

// ==========================================
// ЧЕРЕПАХА
// ==========================================

export function TurtleEnemy({
  position = [0, 0, 0],
  speed = 1
}) {
  const enemy = useRef();

  useFrame((state) => {
    if (!enemy.current) return;

    const time = state.clock.elapsedTime;

    enemy.current.position.x =
      position[0] + Math.sin(time * speed) * 2;

    enemy.current.rotation.z =
      Math.sin(time * speed * 3) * 0.05;
  });

  return (
    <group ref={enemy} position={position}>

      {/* ПАНЦИРЬ */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <sphereGeometry args={[0.65, 24, 16]} />

        <meshStandardMaterial
          color="#238b43"
          roughness={0.8}
        />
      </mesh>

      {/* ТЕЛО */}
      <mesh position={[0, 0.32, 0]}>
        <sphereGeometry args={[0.42, 20, 16]} />
        <meshStandardMaterial color="#76c74e" />
      </mesh>

      {/* ГОЛОВА */}
      <mesh position={[0, 0.48, 0.48]}>
        <sphereGeometry args={[0.3, 20, 16]} />
        <meshStandardMaterial color="#83d75b" />
      </mesh>

      {/* ГЛАЗА */}
      <mesh position={[-0.12, 0.55, 0.72]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.12, 0.55, 0.72]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* НОГИ */}
      {[-0.4, 0.4].map(x =>
        [-0.25, 0.25].map(z => (
          <mesh
            key={`${x}-${z}`}
            position={[x, 0.12, z]}
          >
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshStandardMaterial color="#70b94c" />
          </mesh>
        ))
      )}

    </group>
  );
}

// ==========================================
// ОГНЕННЫЙ ПРОТИВНИК
// ==========================================

export function FireEnemy({
  position = [0, 0, 0]
}) {
  const fire = useRef();

  useFrame((state) => {
    if (!fire.current) return;

    const time = state.clock.elapsedTime;

    fire.current.scale.y =
      1 + Math.sin(time * 9) * 0.12;

    fire.current.rotation.z =
      Math.sin(time * 5) * 0.12;
  });

  return (
    <group ref={fire} position={position}>

      <mesh position={[0, 0.55, 0]} castShadow>
        <sphereGeometry args={[0.48, 20, 16]} />

        <meshStandardMaterial
          color="#ff5b16"
          emissive="#ff3000"
          emissiveIntensity={1.5}
        />
      </mesh>

      <mesh position={[0, 1.05, 0]}>
        <coneGeometry args={[0.35, 0.9, 12]} />

        <meshStandardMaterial
          color="#ffcf26"
          emissive="#ff7100"
          emissiveIntensity={1.2}
        />
      </mesh>

      <mesh position={[-0.14, 0.62, 0.4]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.14, 0.62, 0.4]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

    </group>
  );
}

// ==========================================
// БОСС
// ==========================================

export function BossEnemy({
  position = [0, 0, 0]
}) {
  const boss = useRef();

  useFrame((state) => {
    if (!boss.current) return;

    const time = state.clock.elapsedTime;

    boss.current.position.x =
      position[0] + Math.sin(time * 0.7) * 3;

    boss.current.position.y =
      position[1] + Math.sin(time * 2) * 0.12;
  });

  return (
    <group ref={boss} position={position}>

      {/* ТЕЛО */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <sphereGeometry args={[1.1, 32, 24]} />

        <meshStandardMaterial
          color="#8e2939"
          roughness={0.65}
        />
      </mesh>

      {/* ГОЛОВА */}
      <mesh position={[0, 2.05, 0.1]} castShadow>
        <sphereGeometry args={[0.8, 24, 20]} />

        <meshStandardMaterial color="#b83b42" />
      </mesh>

      {/* РОГА */}
      {[-0.55, 0.55].map(x => (
        <mesh
          key={x}
          position={[x, 2.75, 0]}
          rotation={[0, 0, x > 0 ? -0.5 : 0.5]}
        >
          <coneGeometry args={[0.25, 0.9, 12]} />
          <meshStandardMaterial color="#e9d6a3" />
        </mesh>
      ))}

      {/* ГЛАЗА */}
      <mesh position={[-0.3, 2.12, 0.78]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color="#ffcc22"
          emissive="#ff6600"
          emissiveIntensity={0.7}
        />
      </mesh>

      <mesh position={[0.3, 2.12, 0.78]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color="#ffcc22"
          emissive="#ff6600"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* ПАНЦИРЬ */}
      <mesh position={[0, 1, -0.65]}>
        <sphereGeometry
          args={[1, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
        />
        <meshStandardMaterial color="#3b5b38" />
      </mesh>

    </group>
  );
           }
