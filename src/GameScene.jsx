import React, { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Sky,
  Environment,
  Sparkles
} from "@react-three/drei";

import * as THREE from "three";
import Player from "./Player.jsx";

// =====================================
// НАСТРОЙКИ УРОВНЯ
// =====================================

const GROUND_Y = 0.25;
const PLAYER_START = [0, GROUND_Y, 2.5];

// =====================================
// НЕБО И ФОН
// =====================================

function Background() {
  return (
    <>
      <color attach="background" args={["#87ceeb"]} />

      <Sky
        distance={450000}
        sunPosition={[80, 60, 40]}
        inclination={0.5}
        azimuth={0.25}
      />

      <fog attach="fog" args={["#a6d9f5", 35, 115]} />

      {/* ДАЛЬНИЕ ГОРЫ */}
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh
          key={i}
          position={[i * 15 - 20, 3, -12]}
        >
          <coneGeometry
            args={[
              5 + (i % 4),
              9 + (i % 5) * 2,
              5
            ]}
          />
          <meshStandardMaterial
            color={i % 2 ? "#719b91" : "#91b5a5"}
            flatShading
          />
        </mesh>
      ))}

      {/* ОБЛАКА */}
      {Array.from({ length: 15 }).map((_, i) => (
        <group
          key={i}
          position={[i * 18 - 15, 10 + (i % 3), -7]}
        >
          <mesh>
            <sphereGeometry args={[1.5, 16, 12]} />
            <meshBasicMaterial color="white" />
          </mesh>

          <mesh position={[1.2, -0.2, 0]}>
            <sphereGeometry args={[1.1, 16, 12]} />
            <meshBasicMaterial color="white" />
          </mesh>

          <mesh position={[-1.1, -0.2, 0]}>
            <sphereGeometry args={[1.1, 16, 12]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </group>
      ))}
    </>
  );
}

// =====================================
// ЗЕМЛЯ
// =====================================

function Ground() {
  return (
    <group>
      {/* ОСНОВНАЯ ЗЕМЛЯ */}
      <mesh
        position={[100, -0.25, 0]}
        receiveShadow
      >
        <boxGeometry args={[280, 1, 8]} />
        <meshStandardMaterial color="#85502d" />
      </mesh>

      {/* ТРАВА */}
      <mesh
        position={[100, 0.29, 0]}
        receiveShadow
      >
        <boxGeometry args={[280, 0.16, 8]} />
        <meshStandardMaterial
          color="#42ad35"
          roughness={1}
        />
      </mesh>

      {/* ВЕРХНИЙ СЛОЙ */}
      <mesh position={[100, 0.39, 0]}>
        <boxGeometry args={[280, 0.08, 8]} />
        <meshStandardMaterial color="#65d34a" />
      </mesh>

      {/* ТЕКСТУРА ЗЕМЛИ */}
      {Array.from({ length: 180 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            -35 + i * 1.5,
            -0.55,
            (i % 3) - 1
          ]}
        >
          <boxGeometry args={[0.35, 0.25, 0.25]} />
          <meshStandardMaterial
            color={i % 2 ? "#754322" : "#986039"}
          />
        </mesh>
      ))}
    </group>
  );
}

// =====================================
// ДЕРЕВЬЯ
// =====================================

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.32, 2.4, 8]} />
        <meshStandardMaterial color="#704323" />
      </mesh>

      <mesh position={[0, 2.8, 0]} castShadow>
        <sphereGeometry args={[1.25, 12, 10]} />
        <meshStandardMaterial color="#237c32" flatShading />
      </mesh>

      <mesh position={[0.65, 2.65, 0.1]}>
        <sphereGeometry args={[0.75, 12, 10]} />
        <meshStandardMaterial color="#329b38" flatShading />
      </mesh>

      <mesh position={[-0.65, 2.6, -0.1]}>
        <sphereGeometry args={[0.8, 12, 10]} />
        <meshStandardMaterial color="#2c8d35" flatShading />
      </mesh>
    </group>
  );
}

// =====================================
// ДЕКОРАТИВНЫЕ ДЕРЕВЬЯ УРОВНЯ
// =====================================

function Forest() {
  const trees = [
    [-8, 0, -4],
    [8, 0, -5],
    [17, 0, -5],
    [27, 0, -5],
    [39, 0, -5],
    [53, 0, -5],
    [67, 0, -5],
    [82, 0, -5],
    [98, 0, -5],
    [115, 0, -5],
    [132, 0, -5],
    [148, 0, -5],
    [165, 0, -5],
    [182, 0, -5],
    [199, 0, -5],
    [218, 0, -5]
  ];

  return (
    <>
      {trees.map((p, i) => (
        <Tree
          key={i}
          position={p}
          scale={0.8 + (i % 4) * 0.15}
        />
      ))}
    </>
  );
}

// =====================================
// КИРПИЧНЫЙ БЛОК
// =====================================

function Brick({ position }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />
        <meshStandardMaterial
          color="#bd682f"
          roughness={0.85}
        />
      </mesh>

      <mesh position={[0, 0, 0.42]}>
        <boxGeometry args={[0.94, 0.08, 0.03]} />
        <meshStandardMaterial color="#e69a53" />
      </mesh>

      <mesh position={[0, 0, -0.42]}>
        <boxGeometry args={[0.94, 0.08, 0.03]} />
        <meshStandardMaterial color="#a34d24" />
      </mesh>
    </group>
  );
}

// =====================================
// БЛОКИ С ВОПРОСИТЕЛЬНЫМ ЗНАКОМ
// =====================================

function QuestionBlock({ position }) {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 2) * 0.04;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <boxGeometry args={[1.1, 1.1, 0.9]} />
        <meshStandardMaterial
          color="#ffc52e"
          emissive="#a85b00"
          emissiveIntensity={0.15}
        />
      </mesh>

      <mesh position={[0, 0, 0.47]}>
        <boxGeometry args={[0.12, 0.65, 0.04]} />
        <meshBasicMaterial color="#fff3ad" />
      </mesh>

      <mesh position={[0, -0.3, 0.47]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color="#fff3ad" />
      </mesh>
    </group>
  );
}

// =====================================
// ТРУБЫ
// =====================================

function Pipe({ position, height = 2.5 }) {
  return (
    <group position={position}>
      <mesh
        position={[0, height / 2, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.85, 0.85, height, 20]} />
        <meshStandardMaterial
          color="#159b38"
          roughness={0.55}
        />
      </mesh>

      <mesh
        position={[0, height, 0]}
        castShadow
      >
        <cylinderGeometry args={[1.05, 1.05, 0.45, 20]} />
        <meshStandardMaterial color="#28c94a" />
      </mesh>

      <mesh
        position={[0, height + 0.23, 0]}
      >
        <cylinderGeometry args={[0.7, 0.7, 0.04, 20]} />
        <meshStandardMaterial color="#087b29" />
      </mesh>
    </group>
  );
}

// =====================================
// МОНЕТА
// =====================================

function Coin({ position, onCollect }) {
  const ref = useRef();
  const collected = useRef(false);
  const [visible, setVisible] = useState(true);
  const { scene } = useThree();

  useFrame((state, delta) => {
    if (!ref.current || collected.current) return;

    ref.current.rotation.y += delta * 3;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 3 + position[0]) * 0.12;

    const player = scene.getObjectByName("adventure-player");

    if (!player) return;

    const dx = player.position.x - position[0];
    const dy = player.position.y + 1 - position[1];

    if (Math.abs(dx) < 0.9 && Math.abs(dy) < 1.25) {
      collected.current = true;
      setVisible(false);
      onCollect?.();
    }
  });

  if (!visible) return null;

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.12, 24]} />
        <meshStandardMaterial
          color="#ffd52e"
          metalness={0.7}
          roughness={0.2}
          emissive="#ffb300"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh position={[0, 0, 0.08]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color="#fff7a1" />
      </mesh>

      <pointLight
        color="#ffd52e"
        intensity={0.5}
        distance={2}
      />
    </group>
  );
}

// =====================================
// ВРАГ
// =====================================

function Enemy({ position }) {
  const ref = useRef();
  const startX = position[0];

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.position.x =
      startX + Math.sin(state.clock.elapsedTime * 0.8) * 1.5;
  });

  return (
    <group ref={ref} position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.55, 16, 12]} />
        <meshStandardMaterial color="#9a542c" />
      </mesh>

      <mesh position={[-0.19, 0.12, 0.42]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="white" />
      </mesh>

      <mesh position={[0.19, 0.12, 0.42]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="white" />
      </mesh>

      <mesh position={[-0.19, 0.12, 0.5]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="black" />
      </mesh>

      <mesh position={[0.19, 0.12, 0.5]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="black" />
      </mesh>
    </group>
  );
}

// =====================================
// ФИНИШНЫЙ ФЛАГ
// =====================================

function FinishFlag() {
  return (
    <group position={[225, 0, 0]}>
      <mesh position={[0, 4, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 8, 12]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>

      <mesh position={[0.85, 5.4, 0]}>
        <boxGeometry args={[1.7, 1, 0.12]} />
        <meshStandardMaterial
          color="#25c94a"
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.65, 0.65, 0.7, 16]} />
        <meshStandardMaterial color="#d4d4d4" />
      </mesh>

      <pointLight
        position={[0, 5, 1]}
        color="#58ff78"
        intensity={1}
        distance={8}
      />
    </group>
  );
}

// =====================================
// КАМЕРА СЛЕДИТ ЗА ГЕРОЕМ
// =====================================

function SideCamera() {
  const { camera, scene } = useThree();

  useFrame((state, delta) => {
    const player = scene.getObjectByName("adventure-player");

    if (!player) return;

    const targetX = player.position.x + 4;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetX,
      5,
      delta
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      5.2,
      4,
      delta
    );

    camera.lookAt(
      player.position.x + 4,
      2.1,
      0
    );
  });

  return null;
}

// =====================================
// ИГРОВОЙ МИР
// =====================================

function World({ move, onCoinCollect }) {
  const coinPositions = [
    [5, 2.2, 2.5],
    [6.2, 2.2, 2.5],
    [7.4, 2.2, 2.5],
    [14, 3.2, 2.5],
    [15.2, 3.2, 2.5],
    [16.4, 3.2, 2.5],
    [25, 2.3, 2.5],
    [26.2, 2.3, 2.5],
    [27.4, 2.3, 2.5],
    [37, 3.4, 2.5],
    [38.2, 3.4, 2.5],
    [39.4, 3.4, 2.5],
    [50, 2.3, 2.5],
    [51.2, 2.3, 2.5],
    [52.4, 2.3, 2.5],
    [70, 2.5, 2.5],
    [71.2, 2.5, 2.5],
    [72.4, 2.5, 2.5],
    [92, 3.2, 2.5],
    [93.2, 3.2, 2.5],
    [94.4, 3.2, 2.5],
    [120, 2.5, 2.5],
    [121.2, 2.5, 2.5],
    [122.4, 2.5, 2.5],
    [150, 3.2, 2.5],
    [151.2, 3.2, 2.5],
    [152.4, 3.2, 2.5],
    [180, 2.5, 2.5],
    [181.2, 2.5, 2.5],
    [182.4, 2.5, 2.5]
  ];

  return (
    <>
      <Background />

      <ambientLight intensity={0.8} />

      <directionalLight
        position={[15, 25, 15]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <Environment preset="sunset" />

      <Ground />

      <Forest />

      {/* ПЕРСОНАЖ */}
      <group name="adventure-player">
        <Player
          position={PLAYER_START}
          move={move}
        />
      </group>

      {/* КИРПИЧНЫЕ БЛОКИ */}
      {[12, 13, 14, 28, 29, 45, 46, 47, 75, 76, 110, 111, 140, 141, 170, 171].map(
        (x, i) => (
          <Brick
            key={i}
            position={[x, 3.1, 2.5]}
          />
        )
      )}

      {/* БЛОКИ С ВОПРОСАМИ */}
      {[18, 32, 60, 85, 130, 160, 190].map((x, i) => (
        <QuestionBlock
          key={i}
          position={[x, 3.2, 2.5]}
        />
      ))}

      {/* ТРУБЫ */}
      <Pipe position={[21, 0.25, 2.5]} height={2.2} />
      <Pipe position={[43, 0.25, 2.5]} height={3.2} />
      <Pipe position={[65, 0.25, 2.5]} height={2.4} />
      <Pipe position={[100, 0.25, 2.5]} height={3.4} />
      <Pipe position={[155, 0.25, 2.5]} height={2.5} />
      <Pipe position={[195, 0.25, 2.5]} height={3.2} />

      {/* МОНЕТЫ */}
      {coinPositions.map((position, i) => (
        <Coin
          key={i}
          position={position}
          onCollect={onCoinCollect}
        />
      ))}

      {/* ВРАГИ */}
      <Enemy position={[35, 0.9, 2.5]} />
      <Enemy position={[58, 0.9, 2.5]} />
      <Enemy position={[88, 0.9, 2.5]} />
      <Enemy position={[145, 0.9, 2.5]} />
      <Enemy position={[175, 0.9, 2.5]} />

      {/* ФИНИШ */}
      <FinishFlag />

      {/* ЭФФЕКТЫ */}
      <Sparkles
        count={80}
        scale={[230, 12, 8]}
        size={2}
        speed={0.3}
        opacity={0.4}
        position={[100, 5, -2]}
      />

      <SideCamera />
    </>
  );
}

// =====================================
// ГЛАВНАЯ СЦЕНА
// =====================================

export default function GameScene({
  move,
  onCoinCollect
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [4, 5.2, 22],
        fov: 42,
        near: 0.1,
        far: 300
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance"
      }}
    >
      <World
        move={move}
        onCoinCollect={onCoinCollect}
      />
    </Canvas>
  );
}
