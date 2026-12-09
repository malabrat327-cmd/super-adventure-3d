import React, { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Sky,
  Sparkles,
  Float,
  Environment,
  ContactShadows
} from "@react-three/drei";

import * as THREE from "three";
import Player from "./Player.jsx";

// =====================================
// ЛАНДШАФТ
// =====================================

function Terrain() {
  const geometry = React.useMemo(() => {
    const geo = new THREE.CircleGeometry(25, 128);
    geo.rotateX(-Math.PI / 2);

    const position = geo.attributes.position;

    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const z = position.getZ(i);
      const distance = Math.sqrt(x * x + z * z);

      let height =
        Math.sin(x * 0.35) * 0.35 +
        Math.cos(z * 0.3) * 0.3 +
        Math.sin((x + z) * 0.2) * 0.25;

      const flatArea = 1 - THREE.MathUtils.smoothstep(
        distance,
        3,
        7
      );

      height *= 1 - flatArea;

      const edge = THREE.MathUtils.smoothstep(
        distance,
        20,
        25
      );

      height -= edge * 3;

      position.setY(i, height);
    }

    geo.computeVertexNormals();

    return geo;
  }, []);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial
        color="#4b9144"
        roughness={1}
      />
    </mesh>
  );
}

// =====================================
// ОСНОВА ОСТРОВА
// =====================================

function IslandBase() {
  return (
    <group position={[0, -2, 0]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[25, 20, 4, 96]} />
        <meshStandardMaterial color="#62442f" roughness={1} />
      </mesh>

      <mesh position={[0, 2.05, 0]} receiveShadow>
        <cylinderGeometry args={[25, 25, 0.25, 96]} />
        <meshStandardMaterial color="#4b9144" roughness={1} />
      </mesh>

      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[23, 20, 1, 96]} />
        <meshStandardMaterial color="#79563a" />
      </mesh>
    </group>
  );
}

// =====================================
// ДЕРЕВЬЯ
// =====================================

function Tree({ position, scale = 1 }) {
  const leaves = [
    [0, 2, 0, 1],
    [0.5, 2.5, 0.1, 0.65],
    [-0.5, 2.5, -0.1, 0.7],
    [0, 3, 0, 0.65]
  ];

  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.18, 0.32, 1.8, 12]} />
        <meshStandardMaterial color="#68432b" />
      </mesh>

      {leaves.map((leaf, index) => (
        <mesh
          key={index}
          castShadow
          position={[leaf[0], leaf[1], leaf[2]]}
        >
          <sphereGeometry args={[leaf[3], 24, 24]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#287c3d" : "#49a84b"}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

// =====================================
// КАМНИ
// =====================================

function Rock({ position, scale = 1 }) {
  return (
    <mesh
      position={position}
      scale={scale}
      rotation={[0.2, 0.5, 0.1]}
      castShadow
    >
      <dodecahedronGeometry args={[0.7, 1]} />
      <meshStandardMaterial color="#858b80" roughness={0.95} />
    </mesh>
  );
}

// =====================================
// ХОЛМЫ
// =====================================

function Hill({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
        <sphereGeometry args={[2, 32, 24]} />
        <meshStandardMaterial color="#477d38" />
      </mesh>

      <mesh position={[0, 2.3, 0]}>
        <sphereGeometry args={[1.05, 24, 24]} />
        <meshStandardMaterial color="#579b45" />
      </mesh>
    </group>
  );
}

// =====================================
// ДОРОЖКА
// =====================================

function Path() {
  const points = [
    new THREE.Vector3(0, 0.08, 5),
    new THREE.Vector3(2, 0.08, 2),
    new THREE.Vector3(4, 0.08, -1),
    new THREE.Vector3(2, 0.08, -5),
    new THREE.Vector3(-2, 0.08, -8),
    new THREE.Vector3(-5, 0.08, -11)
  ];

  const curve = new THREE.CatmullRomCurve3(points);

  const geometry = new THREE.TubeGeometry(
    curve,
    100,
    1.15,
    12,
    false
  );

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial color="#c4a276" roughness={1} />
    </mesh>
  );
}

// =====================================
// ОЗЕРО
// =====================================

function Lake() {
  const water = useRef();

  useFrame((state) => {
    if (!water.current) return;

    water.current.material.opacity =
      0.72 + Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
  });

  return (
    <group position={[10, 0.08, -9]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 1, 1]}>
        <circleGeometry args={[4.5, 64]} />
        <meshStandardMaterial color="#375f39" />
      </mesh>

      <mesh
        ref={water}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.06, 0]}
      >
        <circleGeometry args={[3.9, 64]} />
        <meshPhysicalMaterial
          color="#38bce8"
          transparent
          opacity={0.75}
          roughness={0.12}
          metalness={0.2}
        />
      </mesh>

      <Sparkles
        count={35}
        scale={[7, 0.5, 7]}
        size={2}
        speed={0.5}
        color="#c4f6ff"
      />
    </group>
  );
}

// =====================================
// МОСТ
// =====================================

function Bridge() {
  return (
    <group position={[-9, 0.1, 3]} rotation={[0, 0.2, 0]}>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={i}
          position={[0, 0, i * 0.65]}
          castShadow
        >
          <boxGeometry args={[2.2, 0.18, 0.62]} />
          <meshStandardMaterial color="#93613b" />
        </mesh>
      ))}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 1.05, 0.55, 2.6]}
        >
          <boxGeometry args={[0.16, 1, 6]} />
          <meshStandardMaterial color="#67452d" />
        </mesh>
      ))}
    </group>
  );
}

// =====================================
// ЭФФЕКТ СБОРА МОНЕТЫ
// =====================================

function CoinBurst({ position }) {
  const group = useRef();
  const particles = useRef([]);
  const materials = useRef([]);
  const elapsed = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;

    elapsed.current += delta;

    const time = elapsed.current;

    particles.current.forEach((particle, index) => {
      if (!particle) return;

      const angle = (index / 8) * Math.PI * 2;
      const distance = time * 2.5;

      particle.position.set(
        Math.cos(angle) * distance,
        Math.sin(time * 7 + index) * 0.4 + distance * 0.4,
        Math.sin(angle) * distance
      );

      const scale = Math.max(0, 0.16 * (1 - time * 2));

      particle.scale.setScalar(scale);

      const material = materials.current[index];

      if (material) {
        material.opacity = Math.max(0, 1 - time * 2);
      }
    });

    if (time > 0.6) {
      group.current.visible = false;
    }
  });

  return (
    <group ref={group} position={position}>
      {Array.from({ length: 8 }).map((_, index) => (
        <mesh
          key={index}
          ref={element => {
            particles.current[index] = element;
          }}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            ref={element => {
              materials.current[index] = element;
            }}
            color="#ffd447"
            transparent
            opacity={1}
          />
        </mesh>
      ))}
    </group>
  );
}

// =====================================
// МОНЕТА С СИСТЕМОЙ СБОРА
// =====================================

function Coin({ position, index, onCollect }) {
  const ref = useRef();

  const collected = useRef(false);
  const burstPosition = useRef(new THREE.Vector3());

  const [showBurst, setShowBurst] = useState(false);

  const { scene } = useThree();

  useFrame((state) => {
    if (!ref.current || collected.current) return;

    // Вращение монеты
    ref.current.rotation.y =
      state.clock.elapsedTime * 2.5;

    ref.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 2 + index) * 0.2;

    // Находим персонажа
    const container = scene.getObjectByName("adventure-player");

    if (!container || !container.children.length) return;

    const player = container.children[0];

    const playerPosition = new THREE.Vector3();
    const coinPosition = new THREE.Vector3();

    player.getWorldPosition(playerPosition);
    ref.current.getWorldPosition(coinPosition);

    // Учитываем высоту тела персонажа
    playerPosition.y += 1;

    const distance = playerPosition.distanceTo(coinPosition);

    // Проверяем столкновение
    if (distance < 1.35) {
      collected.current = true;

      // Запоминаем место появления эффекта
      burstPosition.current.copy(coinPosition);

      // Скрываем монету
      ref.current.visible = false;

      // Запускаем золотые частицы
      setShowBurst(true);

      // Начисляем монету
      onCollect?.();
    }
  });

  return (
    <>
      {!collected.current && (
        <Float speed={2} floatIntensity={0.2}>
          <mesh ref={ref} position={position} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />

            <meshStandardMaterial
              color="#ffd447"
              metalness={0.85}
              roughness={0.18}
              emissive="#a86b00"
              emissiveIntensity={0.3}
            />
          </mesh>
        </Float>
      )}

      {showBurst && (
        <CoinBurst
          position={burstPosition.current.toArray()}
        />
      )}
    </>
  );
}

// =====================================
// КРИСТАЛЛЫ
// =====================================

function Crystal({ position }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y =
      state.clock.elapsedTime * 0.8;

    ref.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 1.8) * 0.12;
  });

  return (
    <Float speed={1.5} floatIntensity={0.2}>
      <mesh ref={ref} position={position} castShadow>
        <octahedronGeometry args={[0.55, 0]} />

        <meshPhysicalMaterial
          color="#65eaff"
          metalness={0.3}
          roughness={0.1}
          emissive="#087bff"
          emissiveIntensity={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

// =====================================
// КАМЕРА
// =====================================

function FollowCamera() {
  const { camera, scene } = useThree();

  const target = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const playerPosition = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const container = scene.getObjectByName("adventure-player");

    if (!container || !container.children.length) return;

    const player = container.children[0];

    player.getWorldPosition(playerPosition.current);

    const p = playerPosition.current;
    const dt = Math.min(delta, 0.05);

    target.current.set(
      p.x + 9,
      p.y + 7,
      p.z + 11
    );

    camera.position.lerp(
      target.current,
      1 - Math.exp(-4 * dt)
    );

    look.current.set(
      p.x,
      p.y + 1.2,
      p.z
    );

    camera.lookAt(look.current);
  });

  return null;
}

// =====================================
// ИГРОВОЙ МИР
// =====================================

function World({ move, onCoinCollect }) {
  const trees = [
    [-5, 0, -3],
    [-7, 0, -7],
    [-11, 0, -5],
    [-14, 0, -9],
    [-17, 0, -4],
    [7, 0, -3],
    [13, 0, -4],
    [16, 0, -8],
    [18, 0, -2],
    [7, 0, 7],
    [12, 0, 12],
    [-5, 0, 12],
    [-11, 0, 10],
    [-16, 0, 7],
    [0, 0, -16],
    [5, 0, -17],
    [-6, 0, -18],
    [14, 0, 5]
  ];

  const coinPositions = [
    [-2, 2, 1],
    [0, 2.5, 0],
    [2, 2, 1],
    [4, 2, -3],
    [6, 2, -5],
    [-4, 2, -5],
    [-7, 2, -8],
    [8, 2, 4],
    [10, 2, 6],
    [-9, 2, 7],
    [12, 2, -10],
    [-13, 2, -12]
  ];

  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[10, 15, 8]}
        inclination={0.5}
        azimuth={0.25}
      />

      <ambientLight intensity={0.8} />

      <directionalLight
        position={[10, 18, 8]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <hemisphereLight
        skyColor="#b8e7ff"
        groundColor="#53633a"
        intensity={0.8}
      />

      <IslandBase />
      <Terrain />

      <Path />
      <Lake />
      <Bridge />

      {/* ПЕРСОНАЖ */}

      <group name="adventure-player">
        <Player
          position={[0, 0.25, 2.5]}
          move={move}
        />
      </group>

      {/* ЛЕС */}

      {trees.map((position, index) => (
        <Tree
          key={index}
          position={position}
          scale={0.8 + (index % 3) * 0.2}
        />
      ))}

      {/* ХОЛМЫ */}

      <Hill position={[-13, 0, -14]} scale={1.5} />
      <Hill position={[14, 0, 13]} scale={1.2} />
      <Hill position={[17, 0, -13]} scale={1.3} />
      <Hill position={[-16, 0, 12]} scale={1.1} />

      {/* КАМНИ */}

      <Rock position={[-3, 0.4, 5]} />
      <Rock position={[5, 0.4, 4]} scale={1.3} />
      <Rock position={[-12, 0.4, 3]} scale={1.5} />
      <Rock position={[12, 0.4, -2]} />
      <Rock position={[2, 0.4, -12]} scale={1.4} />

      {/* МОНЕТЫ */}

      {coinPositions.map((position, index) => (
        <Coin
          key={index}
          position={position}
          index={index}
          onCollect={onCoinCollect}
        />
      ))}

      {/* КРИСТАЛЛЫ */}

      <Crystal position={[5, 1.5, -9]} />
      <Crystal position={[-8, 1.5, -12]} />
      <Crystal position={[13, 1.5, 8]} />

      {/* МАГИЧЕСКИЕ ЧАСТИЦЫ */}

      <Sparkles
        count={180}
        scale={[45, 10, 45]}
        size={2}
        speed={0.35}
        color="#fff2b5"
      />

      <ContactShadows
        position={[0, 0.15, 0]}
        opacity={0.35}
        scale={45}
        blur={2.5}
        far={12}
      />

      <FollowCamera />

      <Environment preset="sunset" />
    </>
  );
}

// =====================================
// ГЛАВНАЯ СЦЕНА
// =====================================

export default function GameScene({ move, onCoinCollect }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [9, 7, 11],
        fov: 45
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
