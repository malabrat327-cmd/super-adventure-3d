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

const WORLD_LENGTH = 260;
const GROUND_TOP = 0;
const PLAYER_START = [0, GROUND_TOP, 0];

// ========================================
// НЕБО И ФОН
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

      <fog attach="fog" args={["#a5dcff", 65, 150]} />

      {/* ДАЛЬНИЕ ГОРЫ */}
      <mesh position={[65, 7, -35]}>
        <coneGeometry args={[24, 20, 5]} />
        <meshStandardMaterial color="#91b8ce" />
      </mesh>

      <mesh position={[105, 8, -38]}>
        <coneGeometry args={[30, 24, 5]} />
        <meshStandardMaterial color="#83abc4" />
      </mesh>

      <mesh position={[155, 7, -35]}>
        <coneGeometry args={[26, 20, 5]} />
        <meshStandardMaterial color="#9cc4d8" />
      </mesh>

      {/* ОБЛАКА */}
      {Array.from({ length: 16 }).map((_, i) => (
        <group
          key={i}
          position={[
            i * 17 - 5,
            9 + (i % 3) * 2,
            -15
          ]}
        >
          <mesh>
            <sphereGeometry args={[1.4, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[1.2, -0.2, 0]}>
            <sphereGeometry args={[1.1, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[-1.1, -0.2, 0]}>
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
        <meshStandardMaterial color="#8b4d25" />
      </mesh>

      <mesh
        position={[WORLD_LENGTH / 2, -0.04, 0]}
        receiveShadow
      >
        <boxGeometry args={[WORLD_LENGTH, 0.12, 9.05]} />
        <meshStandardMaterial color="#38a83c" />
      </mesh>

      {/* ТРАВИНКИ */}
      {Array.from({ length: 150 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            i * 1.75,
            0.04,
            (i % 5 - 2) * 0.65
          ]}
        >
          <coneGeometry args={[0.12, 0.3, 4]} />
          <meshStandardMaterial color="#248d32" />
        </mesh>
      ))}
    </group>
  );
}

// ========================================
// ДЕРЕВЬЯ
// ========================================

function Tree({ x, z = -3, scale = 1 }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.28, 2, 8]} />
        <meshStandardMaterial color="#75421f" />
      </mesh>

      <mesh position={[0, 2.3, 0]} castShadow>
        <sphereGeometry args={[1.15, 16, 16]} />
        <meshStandardMaterial color="#208b37" />
      </mesh>

      <mesh position={[-0.65, 2.05, 0.1]} castShadow>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshStandardMaterial color="#32a94a" />
      </mesh>

      <mesh position={[0.65, 2.1, 0.1]} castShadow>
        <sphereGeometry args={[0.75, 16, 16]} />
        <meshStandardMaterial color="#177a31" />
      </mesh>
    </group>
  );
}

function Forest() {
  const trees = Array.from({ length: 30 }, (_, i) => ({
    x: i * 9 + 4,
    scale: 0.8 + (i % 3) * 0.2,
    z: i % 2 === 0 ? -4 : 4
  }));

  return (
    <>
      {trees.map((tree, i) => (
        <Tree key={i} {...tree} />
      ))}
    </>
  );
}

// ========================================
// ОБЫЧНЫЙ БЛОК
// ========================================

function Brick({ position }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#b95c2b" />
      </mesh>

      <mesh position={[0, 0, 0.51]}>
        <boxGeometry args={[0.92, 0.07, 0.025]} />
        <meshStandardMaterial color="#e99a56" />
      </mesh>

      <mesh position={[0, 0.5, 0.51]}>
        <boxGeometry args={[1, 0.06, 0.025]} />
        <meshStandardMaterial color="#7d371d" />
      </mesh>
    </group>
  );
}

// ========================================
// ВОПРОСИТЕЛЬНЫЙ БЛОК
// ========================================

function QuestionBlock({ position }) {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.035;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
        <meshStandardMaterial
          color="#ffbd25"
          metalness={0.1}
          roughness={0.5}
        />
      </mesh>

      <mesh position={[0, 0, 0.57]}>
        <boxGeometry args={[0.7, 0.7, 0.04]} />
        <meshStandardMaterial color="#e88b13" />
      </mesh>

      <mesh position={[0, 0.02, 0.61]}>
        <boxGeometry args={[0.14, 0.45, 0.035]} />
        <meshStandardMaterial color="#fff5b8" />
      </mesh>

      <mesh position={[0, -0.25, 0.62]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#fff5b8" />
      </mesh>

      <mesh position={[0, -0.42, 0.62]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#fff5b8" />
      </mesh>
    </group>
  );
}

// ========================================
// ТРУБЫ
// ========================================

function Pipe({ x, height = 2.3 }) {
  return (
    <group position={[x, 0, 0]}>
      {/* ОСНОВА ТРУБЫ */}
      <mesh
        position={[0, height / 2, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.75, 0.75, height, 20]} />
        <meshStandardMaterial
          color="#138b31"
          roughness={0.45}
        />
      </mesh>

      {/* ВЕРХ ТРУБЫ */}
      <mesh
        position={[0, height, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.95, 0.95, 0.38, 20]} />
        <meshStandardMaterial color="#27bd43" />
      </mesh>

      {/* ТЁМНОЕ ОТВЕРСТИЕ */}
      <mesh position={[0, height + 0.205, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.025, 20]} />
        <meshStandardMaterial color="#064d1a" />
      </mesh>
    </group>
  );
}

// ========================================
// МОНЕТА
// ========================================

function Coin({ position, onCollect }) {
  const ref = useRef();
  const [visible, setVisible] = useState(true);
  const collected = useRef(false);

  useFrame((state) => {
    if (!ref.current || collected.current) return;

    ref.current.rotation.y += 0.045;

    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.12;

    const player = state.scene.getObjectByName("adventure-player");

    if (!player) return;

    const distance = player.position.distanceTo(
      ref.current.position
    );

    if (distance < 1.35) {
      collected.current = true;
      setVisible(false);

      if (onCollect) {
        onCollect(1);
      }
    }
  });

  if (!visible) return null;

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.12, 24]} />
        <meshStandardMaterial
          color="#ffd21c"
          metalness={0.75}
          roughness={0.2}
          emissive="#9a6500"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.075]}>
        <torusGeometry args={[0.22, 0.035, 8, 20]} />
        <meshStandardMaterial color="#fff3a0" />
      </mesh>
    </group>
  );
}

// ========================================
// ВРАГ
// ========================================

function Enemy({ position }) {
  const ref = useRef();
  const startX = position[0];

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.position.x =
      startX + Math.sin(state.clock.elapsedTime * 1.5) * 2;

    ref.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
  });

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.48, 20, 16]} />
        <meshStandardMaterial color="#a65b31" />
      </mesh>

      <mesh position={[-0.17, 0.12, 0.39]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.17, 0.12, 0.39]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[-0.17, 0.12, 0.47]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh position={[0.17, 0.12, 0.47]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}

// ========================================
// СУНДУК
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
        <meshStandardMaterial color="#ffd12e" metalness={0.7} />
      </mesh>
    </group>
  );
}

// ========================================
// ФИНИШ
// ========================================

function FinishFlag() {
  return (
    <group position={[225, 0, 0]}>
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 8, 12]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>

      <mesh position={[0.9, 7, 0]}>
        <boxGeometry args={[1.8, 1, 0.12]} />
        <meshStandardMaterial color="#ffdc22" />
      </mesh>

      <mesh position={[0.2, 0.25, 0]}>
        <cylinderGeometry args={[0.5, 0.7, 0.5, 16]} />
        <meshStandardMaterial color="#d6d6d6" />
      </mesh>
    </group>
  );
}

// ========================================
// КАМЕРА, СЛЕДЯЩАЯ ЗА ИГРОКОМ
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

    camera.lookAt(
      targetX,
      2.4,
      0
    );
  });

  return null;
}

// ========================================
// МИР ИГРЫ
// ========================================

function World({ move, onCoinCollect }) {
  const coins = [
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

  const brickPositions = [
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

  const questionPositions = [
    [17, 2.2, 0],
    [30, 2.2, 0],
    [46, 2.2, 0],
    [58, 2.2, 0],
    [76, 2.2, 0]
  ];

  return (
    <>
      <Background />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[10, 20, 10]}
        intensity={2.2}
        castShadow
      />

      <Environment preset="sunset" />

      <Sparkles
        count={70}
        scale={[WORLD_LENGTH, 8, 12]}
        size={2}
        speed={0.3}
        position={[WORLD_LENGTH / 2, 4, -3]}
        color="#fff4c2"
      />

      <Ground />

      <Forest />

      {/* ПЕРСОНАЖ */}
      <Player
        position={PLAYER_START}
        move={move}
      />

      {/* КИРПИЧИ */}
      {brickPositions.map((position, i) => (
        <Brick
          key={`brick-${i}`}
          position={position}
        />
      ))}

      {/* ВОПРОСИТЕЛЬНЫЕ БЛОКИ */}
      {questionPositions.map((position, i) => (
        <QuestionBlock
          key={`question-${i}`}
          position={position}
        />
      ))}

      {/* ТРУБЫ */}
      <Pipe x={25} height={2.3} />
      <Pipe x={42} height={3.2} />
      <Pipe x={68} height={2.5} />
      <Pipe x={91} height={3.3} />
      <Pipe x={112} height={2.5} />
      <Pipe x={145} height={3.2} />
      <Pipe x={180} height={2.5} />

      {/* МОНЕТЫ */}
      {coins.map((position, i) => (
        <Coin
          key={`coin-${i}`}
          position={position}
          onCollect={onCoinCollect}
        />
      ))}

      {/* ВРАГИ */}
      <Enemy position={[15, 0.5, 0]} />
      <Enemy position={[38, 0.5, 0]} />
      <Enemy position={[65, 0.5, 0]} />
      <Enemy position={[100, 0.5, 0]} />
      <Enemy position={[135, 0.5, 0]} />

      {/* СОКРОВИЩА */}
      <TreasureChest position={[55, 0, 0]} />
      <TreasureChest position={[125, 0, 0]} />
      <TreasureChest position={[170, 0, 0]} />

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
        far: 300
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
