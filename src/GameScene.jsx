import React, { useRef, useState } from "react";

import {
  Canvas,
  useFrame,
  useThree
} from "@react-three/fiber";

import {
  Sky,
  Sparkles,
  Environment,
  ContactShadows
} from "@react-three/drei";

import * as THREE from "three";

import Player from "./Player.jsx";

import {
  GameForest,
  GameMeadow
} from "./game/Environment3D.jsx";

import {
  Coin3D,
  Mushroom3D,
  Star3D
} from "./game/Items3D.jsx";

import {
  BrickBlock,
  QuestionBlock,
  SolidBlock
} from "./game/Blocks3D.jsx";

import {
  WalkerEnemy
} from "./game/Enemies3D.jsx";

// ========================================
// НАСТРОЙКИ МИРА
// ========================================

const WORLD_LENGTH = 260;

const BRICK_POSITIONS = [
  [12, 2.2, 0],
  [13, 2.2, 0],
  [14, 2.2, 0],

  [19, 2.2, 0],
  [20, 2.2, 0],
  [21, 2.2, 0],

  [32, 2.2, 0],
  [33, 2.2, 0],

  [48, 2.2, 0],
  [49, 2.2, 0],
  [50, 2.2, 0],

  [60, 2.2, 0],
  [61, 2.2, 0],

  [78, 2.2, 0],
  [79, 2.2, 0]
];

const QUESTION_POSITIONS = [
  [17, 2.2, 0],
  [30, 2.2, 0],
  [46, 2.2, 0],
  [58, 2.2, 0],
  [76, 2.2, 0]
];

const COIN_POSITIONS = [
  [5, 1.7, 0],
  [7, 1.7, 0],
  [9, 1.7, 0],

  [12, 4.1, 0],
  [13, 4.1, 0],
  [14, 4.1, 0],

  [19, 4.1, 0],
  [20, 4.1, 0],
  [21, 4.1, 0],

  [32, 4.1, 0],
  [33, 4.1, 0],

  [48, 4.1, 0],
  [49, 4.1, 0],
  [50, 4.1, 0],

  [60, 4.1, 0],
  [61, 4.1, 0],

  [78, 4.1, 0],
  [79, 4.1, 0]
];

// ========================================
// ФОН
// ========================================

function Background() {
  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[20, 30, -30]}
        inclination={0.48}
        azimuth={0.25}
      />

      <fog attach="fog" args={["#a5dcff", 65, 170]} />

      <mesh position={[55, 8, -38]}>
        <coneGeometry args={[25, 22, 5]} />
        <meshStandardMaterial color="#91b8ce" />
      </mesh>

      <mesh position={[105, 10, -42]}>
        <coneGeometry args={[32, 27, 5]} />
        <meshStandardMaterial color="#83abc4" />
      </mesh>

      <mesh position={[165, 8, -40]}>
        <coneGeometry args={[28, 23, 5]} />
        <meshStandardMaterial color="#9cc4d8" />
      </mesh>

      {Array.from({ length: 18 }).map((_, i) => (
        <group
          key={i}
          position={[
            i * 16,
            10 + (i % 3) * 2,
            -18
          ]}
        >
          <mesh>
            <sphereGeometry args={[1.5, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[1.2, -0.2, 0]}>
            <sphereGeometry args={[1.1, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[-1.2, -0.2, 0]}>
            <sphereGeometry args={[1.1, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>
        </group>
      ))}
    </>
  );
}

// ========================================
// ЗЕМЛЯ
// ========================================

function Ground() {
  return (
    <group>
      <mesh
        position={[WORLD_LENGTH / 2, -0.55, 0]}
        receiveShadow
      >
        <boxGeometry args={[WORLD_LENGTH, 1, 9]} />
        <meshStandardMaterial color="#80502b" />
      </mesh>

      <mesh
        position={[WORLD_LENGTH / 2, -0.04, 0]}
        receiveShadow
      >
        <boxGeometry args={[WORLD_LENGTH, 0.12, 9.05]} />
        <meshStandardMaterial color="#38a83c" />
      </mesh>

      {Array.from({ length: 260 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            i,
            0.04,
            (i % 5 - 2) * 0.65
          ]}
        >
          <coneGeometry args={[0.1, 0.22, 4]} />
          <meshStandardMaterial color="#248d32" />
        </mesh>
      ))}
    </group>
  );
}

// ========================================
// ТРУБЫ
// ========================================

function Pipe({ x, height = 2.3 }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh
        position={[0, height / 2, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.75, 0.75, height, 24]} />
        <meshStandardMaterial
          color="#138b31"
          roughness={0.4}
        />
      </mesh>

      <mesh
        position={[0, height, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.95, 0.95, 0.38, 24]} />
        <meshStandardMaterial color="#27bd43" />
      </mesh>

      <mesh position={[0, height + 0.2, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.025, 24]} />
        <meshStandardMaterial color="#064d1a" />
      </mesh>
    </group>
  );
}

// ========================================
// СОБИРАЕМАЯ МОНЕТА
// ========================================

function CoinPickup({ position, onCollect }) {
  const group = useRef();
  const [visible, setVisible] = useState(true);
  const collected = useRef(false);

  useFrame(() => {
    if (!group.current || collected.current) return;

    const player = group.current.parent?.getObjectByName(
      "adventure-player"
    );

    if (!player) return;

    const distance = player.position.distanceTo(
      group.current.position
    );

    if (distance < 1.25) {
      collected.current = true;
      setVisible(false);

      onCollect?.(1);
    }
  });

  if (!visible) return null;

  return (
    <group ref={group} position={position}>
      <Coin3D position={[0, 0, 0]} />
    </group>
  );
}

// ========================================
// СОКРОВИЩЕ
// ========================================

function TreasureChest({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[1, 0.7, 0.8]} />
        <meshStandardMaterial color="#8a4b1f" />
      </mesh>

      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[1.05, 0.18, 0.85]} />
        <meshStandardMaterial color="#bd772c" />
      </mesh>

      <mesh position={[0, 0.42, 0.42]}>
        <boxGeometry args={[0.18, 0.3, 0.08]} />
        <meshStandardMaterial
          color="#ffd12e"
          metalness={0.7}
        />
      </mesh>
    </group>
  );
}

// ========================================
// ФИНИШ
// ========================================

function FinishFlag() {
  const flag = useRef();

  useFrame((state) => {
    if (flag.current) {
      flag.current.rotation.y =
        Math.sin(state.clock.elapsedTime) * 0.04;
    }
  });

  return (
    <group position={[225, 0, 0]}>
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 8, 12]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>

      <group ref={flag}>
        <mesh position={[0.9, 7, 0]}>
          <boxGeometry args={[1.8, 1, 0.12]} />
          <meshStandardMaterial color="#ffdc22" />
        </mesh>
      </group>

      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.5, 0.7, 0.5, 16]} />
        <meshStandardMaterial color="#d6d6d6" />
      </mesh>
    </group>
  );
}

// ========================================
// КАМЕРА
// ========================================

function SideCamera() {
  const { camera, scene } = useThree();

  useFrame((state, delta) => {
    const player = scene.getObjectByName("adventure-player");

    if (!player) return;

    const targetX = player.position.x + 3.5;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetX,
      7,
      delta
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      5.5,
      5,
      delta
    );

    camera.position.z = 24;

    camera.lookAt(targetX, 2.4, 0);
  });

  return null;
}

// ========================================
// ИГРОВОЙ МИР
// ========================================

function World({ move, onCoinCollect }) {
  return (
    <>
      <Background />

      <ambientLight intensity={1.4} />

      <directionalLight
        position={[10, 20, 10]}
        intensity={2.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <Environment preset="sunset" />

      <Sparkles
        count={90}
        scale={[WORLD_LENGTH, 8, 12]}
        size={2}
        speed={0.3}
        position={[WORLD_LENGTH / 2, 4, -3]}
        color="#fff4c2"
      />

      {/* ЗЕМЛЯ И ПРИРОДА */}
      <Ground />

      <GameForest length={WORLD_LENGTH} />
      <GameMeadow length={WORLD_LENGTH} />

      {/* ГЛАВНЫЙ ГЕРОЙ */}
      <Player
        position={[0, 0, 0]}
        move={move}
      />

      {/* КИРПИЧИ */}
      {BRICK_POSITIONS.map((position, i) => (
        <BrickBlock
          key={`brick-${i}`}
          position={position}
        />
      ))}

      {/* ВОПРОСИТЕЛЬНЫЕ БЛОКИ */}
      {QUESTION_POSITIONS.map((position, i) => (
        <QuestionBlock
          key={`question-${i}`}
          position={position}
        />
      ))}

      {/* ДОПОЛНИТЕЛЬНЫЕ КАМЕННЫЕ ПЛАТФОРМЫ */}
      <SolidBlock position={[105, 2.2, 0]} />
      <SolidBlock position={[106, 2.2, 0]} />
      <SolidBlock position={[107, 2.2, 0]} />

      <SolidBlock position={[155, 2.2, 0]} />
      <SolidBlock position={[156, 2.2, 0]} />

      {/* ТРУБЫ */}
      <Pipe x={25} height={2.3} />
      <Pipe x={42} height={3.2} />
      <Pipe x={68} height={2.5} />
      <Pipe x={91} height={3.3} />
      <Pipe x={112} height={2.5} />
      <Pipe x={145} height={3.2} />
      <Pipe x={180} height={2.5} />

      {/* МОНЕТЫ */}
      {COIN_POSITIONS.map((position, i) => (
        <CoinPickup
          key={`coin-${i}`}
          position={position}
          onCollect={onCoinCollect}
        />
      ))}

      {/* УСИЛЕНИЯ */}
      <Mushroom3D position={[27, 0.1, 0]} />
      <Mushroom3D position={[95, 0.1, 0]} />

      <Star3D position={[120, 2, 0]} />
      <Star3D position={[175, 2, 0]} />

      {/* ПРОТИВНИКИ */}
      <WalkerEnemy position={[15, 0.5, 0]} />
      <WalkerEnemy position={[38, 0.5, 0]} />
      <WalkerEnemy position={[65, 0.5, 0]} />
      <WalkerEnemy position={[100, 0.5, 0]} />
      <WalkerEnemy position={[135, 0.5, 0]} />

      {/* СОКРОВИЩА */}
      <TreasureChest position={[55, 0, 0]} />
      <TreasureChest position={[125, 0, 0]} />
      <TreasureChest position={[170, 0, 0]} />

      {/* ФИНИШ */}
      <FinishFlag />

      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.35}
        scale={30}
        blur={2}
      />

      <SideCamera />
    </>
  );
}

// ========================================
// ОСНОВНОЙ ЭКРАН
// ========================================

export default function GameScene({
  move,
  onCoinCollect
}) {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 5.5, 24],
        fov: 40,
        near: 0.1,
        far: 350
      }}
      gl={{
        antialias: true,
        alpha: false
      }}
    >
      <color attach="background" args={["#a5dcff"]} />

      <World
        move={move}
        onCoinCollect={onCoinCollect}
      />
    </Canvas>
  );
}
