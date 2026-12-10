import React, { useMemo } from "react";
import * as THREE from "three";

// ==========================================
// МАТЕРИАЛЫ
// ==========================================

const materials = {
  grass: new THREE.MeshStandardMaterial({
    color: "#55b83c",
    roughness: 1
  }),

  darkGrass: new THREE.MeshStandardMaterial({
    color: "#267b32",
    roughness: 1
  }),

  trunk: new THREE.MeshStandardMaterial({
    color: "#75401f",
    roughness: 1
  }),

  trunkLight: new THREE.MeshStandardMaterial({
    color: "#a66a35",
    roughness: 1
  }),

  leaves: new THREE.MeshStandardMaterial({
    color: "#18843a",
    roughness: 0.9
  }),

  leavesLight: new THREE.MeshStandardMaterial({
    color: "#36ad43",
    roughness: 0.9
  }),

  leavesBright: new THREE.MeshStandardMaterial({
    color: "#65ce50",
    roughness: 0.9
  }),

  stone: new THREE.MeshStandardMaterial({
    color: "#858e96",
    roughness: 0.95
  }),

  stoneLight: new THREE.MeshStandardMaterial({
    color: "#b0bbc1",
    roughness: 0.9
  }),

  water: new THREE.MeshStandardMaterial({
    color: "#31bde8",
    roughness: 0.15,
    metalness: 0.15,
    transparent: true,
    opacity: 0.85
  })
};

const flowerMaterials = {
  red: new THREE.MeshStandardMaterial({ color: "#ff4264" }),
  yellow: new THREE.MeshStandardMaterial({ color: "#ffdc35" }),
  white: new THREE.MeshStandardMaterial({ color: "#ffffff" }),
  purple: new THREE.MeshStandardMaterial({ color: "#b66cff" })
};

// ==========================================
// ДЕРЕВО
// ==========================================

export function GameTree({
  position = [0, 0, 0],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>

      {/* Корни */}
      {[0, 1, 2, 3].map(i => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 2) * 0.25,
            0.12,
            Math.sin(i * Math.PI / 2) * 0.25
          ]}
          rotation={[0, i * Math.PI / 2, -0.3]}
          material={materials.trunk}
        >
          <cylinderGeometry args={[0.08, 0.2, 0.55, 7]} />
        </mesh>
      ))}

      {/* Ствол */}
      <mesh
        position={[0, 1.35, 0]}
        material={materials.trunk}
        castShadow
      >
        <cylinderGeometry args={[0.2, 0.34, 2.7, 12]} />
      </mesh>

      {/* Светлая сторона ствола */}
      <mesh
        position={[0.12, 1.35, 0.16]}
        material={materials.trunkLight}
        castShadow
      >
        <boxGeometry args={[0.09, 1.9, 0.09]} />
      </mesh>

      {/* Ветки */}
      <mesh
        position={[-0.45, 2.15, 0]}
        rotation={[0, 0, -0.75]}
        material={materials.trunk}
      >
        <cylinderGeometry args={[0.09, 0.13, 1.1, 8]} />
      </mesh>

      <mesh
        position={[0.45, 2.25, 0]}
        rotation={[0, 0, 0.75]}
        material={materials.trunk}
      >
        <cylinderGeometry args={[0.08, 0.13, 1.1, 8]} />
      </mesh>

      {/* Основная крона */}
      <mesh
        position={[0, 3.05, 0]}
        material={materials.leaves}
        castShadow
      >
        <sphereGeometry args={[1.3, 18, 16]} />
      </mesh>

      {/* Боковые объёмы */}
      <mesh
        position={[-0.8, 2.75, 0.12]}
        material={materials.leavesLight}
        castShadow
      >
        <sphereGeometry args={[0.85, 16, 14]} />
      </mesh>

      <mesh
        position={[0.8, 2.8, 0.1]}
        material={materials.leaves}
        castShadow
      >
        <sphereGeometry args={[0.9, 16, 14]} />
      </mesh>

      <mesh
        position={[0, 3.85, 0]}
        material={materials.leavesLight}
        castShadow
      >
        <sphereGeometry args={[0.85, 16, 14]} />
      </mesh>

      {/* Верхушки */}
      <mesh
        position={[-0.35, 3.55, 0.65]}
        material={materials.leavesBright}
      >
        <sphereGeometry args={[0.45, 12, 12]} />
      </mesh>

      <mesh
        position={[0.55, 3.35, -0.55]}
        material={materials.leavesLight}
      >
        <sphereGeometry args={[0.5, 12, 12]} />
      </mesh>

    </group>
  );
}

// ==========================================
// КУСТЫ
// ==========================================

export function GameBush({
  position = [0, 0, 0],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>

      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.55, 12, 10]} />
        <meshStandardMaterial color="#187b31" />
      </mesh>

      <mesh position={[-0.38, 0.28, 0.1]}>
        <sphereGeometry args={[0.4, 12, 10]} />
        <meshStandardMaterial color="#32a842" />
      </mesh>

      <mesh position={[0.38, 0.3, 0.08]}>
        <sphereGeometry args={[0.42, 12, 10]} />
        <meshStandardMaterial color="#238d38" />
      </mesh>

      <mesh position={[0, 0.65, 0.12]}>
        <sphereGeometry args={[0.32, 12, 10]} />
        <meshStandardMaterial color="#55c64b" />
      </mesh>

    </group>
  );
}

// ==========================================
// КАМНИ
// ==========================================

export function GameRock({
  position = [0, 0, 0],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>

      <mesh
        position={[0, 0.35, 0]}
        material={materials.stone}
        castShadow
        receiveShadow
      >
        <dodecahedronGeometry args={[0.75, 1]} />
      </mesh>

      <mesh
        position={[-0.15, 0.72, 0.08]}
        material={materials.stoneLight}
      >
        <dodecahedronGeometry args={[0.25, 0]} />
      </mesh>

    </group>
  );
}

// ==========================================
// ЦВЕТЫ
// ==========================================

export function GameFlower({
  position = [0, 0, 0],
  color = "red",
  scale = 1
}) {
  const flowerMaterial =
    flowerMaterials[color] || flowerMaterials.red;

  return (
    <group position={position} scale={scale}>

      {/* Стебель */}
      <mesh
        position={[0, 0.3, 0]}
        rotation={[0, 0, -0.08]}
      >
        <cylinderGeometry args={[0.025, 0.04, 0.6, 7]} />
        <meshStandardMaterial color="#238c35" />
      </mesh>

      {/* Листья */}
      <mesh
        position={[0.16, 0.28, 0]}
        rotation={[0, 0, -0.65]}
      >
        <sphereGeometry args={[0.16, 10, 8]} />
        <meshStandardMaterial color="#35a849" />
      </mesh>

      <mesh
        position={[-0.13, 0.38, 0]}
        rotation={[0, 0, 0.65]}
      >
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshStandardMaterial color="#278c3b" />
      </mesh>

      {/* Сердцевина */}
      <mesh
        position={[0, 0.67, 0]}
        material={flowerMaterial}
      >
        <sphereGeometry args={[0.13, 12, 10]} />
      </mesh>

      {/* Лепестки */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 3) * 0.19,
            0.67,
            Math.sin(i * Math.PI / 3) * 0.19
          ]}
          material={flowerMaterial}
        >
          <sphereGeometry args={[0.12, 10, 8]} />
        </mesh>
      ))}

      {/* Центр цветка */}
      <mesh position={[0, 0.67, 0.06]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshStandardMaterial
          color="#ffdf45"
          emissive="#8b6510"
          emissiveIntensity={0.2}
        />
      </mesh>

    </group>
  );
}

// ==========================================
// ПУЧКИ ТРАВЫ
// ==========================================

function GrassTuft({
  position = [0, 0, 0],
  scale = 1,
  rotation = 0
}) {
  return (
    <group
      position={position}
      scale={scale}
      rotation={[0, rotation, 0]}
    >
      {[0, 1, 2, 3, 4].map(i => (
        <mesh
          key={i}
          position={[
            Math.sin(i * 1.25) * 0.12,
            0.18,
            Math.cos(i * 1.25) * 0.12
          ]}
          rotation={[
            0,
            i * 1.25,
            (i - 2) * 0.18
          ]}
        >
          <coneGeometry args={[0.09, 0.45, 4]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#27953a" : "#55b943"}
          />
        </mesh>
      ))}
    </group>
  );
}

// ==========================================
// ОБЛАКО
// ==========================================

export function GameCloud({
  position = [0, 0, -12],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>

      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[1, -0.2, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[-1, -0.2, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="white" />
      </mesh>

      <mesh position={[0.1, 0.45, 0]}>
        <sphereGeometry args={[0.75, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <mesh position={[0.4, 0.15, 0.55]}>
        <sphereGeometry args={[0.55, 12, 12]} />
        <meshStandardMaterial color="#f5fbff" />
      </mesh>

    </group>
  );
}

// ==========================================
// ГОРЫ
// ==========================================

export function GameMountain({
  position = [0, 0, -25],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>

      <mesh
        position={[0, 5, 0]}
        material={materials.grass}
      >
        <coneGeometry args={[8, 12, 7]} />
      </mesh>

      <mesh position={[0, 9.2, 0]}>
        <coneGeometry args={[3, 3.5, 7]} />
        <meshStandardMaterial color="#eaf7ff" />
      </mesh>

      <mesh
        position={[-2, 3, 0.1]}
        rotation={[0, 0, 0.3]}
      >
        <coneGeometry args={[1.5, 5, 5]} />
        <meshStandardMaterial color="#4b9e62" />
      </mesh>

    </group>
  );
}

// ==========================================
// ВОДА
// ==========================================

export function GameWater({
  position = [0, 0, 0],
  width = 8
}) {
  return (
    <AnimatedWater
      position={position}
      width={width}
    />
  );
}

function AnimatedWater({
  position,
  width
}) {
  const material = useMemo(
    () => materials.water.clone(),
    []
  );

  return (
    <mesh
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
      material={material}
    >
      <planeGeometry args={[width, 5, 20, 10]} />
    </mesh>
  );
}

// ==========================================
// ВОДОПАД
// ==========================================

export function GameWaterfall({
  position = [0, 0, 0]
}) {
  return (
    <group position={position}>

      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[2.2, 4, 0.15]} />

        <meshStandardMaterial
          color="#4ed8ff"
          transparent
          opacity={0.8}
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>

      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.15, 24]} />

        <meshStandardMaterial
          color="#47cfff"
          transparent
          opacity={0.8}
        />
      </mesh>

    </group>
  );
}

// ==========================================
// ГЕНЕРАТОР СТАБИЛЬНЫХ ЧИСЕЛ
// ==========================================

function seededRandom(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

// ==========================================
// ЛЕС
// ==========================================

export function GameForest({
  length = 220
}) {
  const forest = useMemo(() => {
    const trees = [];
    const bushes = [];
    const rocks = [];

    for (let i = 0; i < 42; i++) {
      const random = seededRandom(i + 10);

      trees.push({
        x: i * (length / 42),
        z: i % 2 === 0 ? -5.5 : 5.5,
        scale: 0.75 + random * 0.5
      });
    }

    for (let i = 0; i < 55; i++) {
      bushes.push({
        x: seededRandom(i + 200) * length,
        z: seededRandom(i + 400) > 0.5 ? -5 : 5,
        scale: 0.55 + seededRandom(i + 600) * 0.5
      });
    }

    for (let i = 0; i < 24; i++) {
      rocks.push({
        x: seededRandom(i + 800) * length,
        z: seededRandom(i + 1000) > 0.5 ? -4.8 : 4.8,
        scale: 0.35 + seededRandom(i + 1200) * 0.55
      });
    }

    return { trees, bushes, rocks };
  }, [length]);

  return (
    <group>

      {forest.trees.map((tree, i) => (
        <GameTree
          key={`tree-${i}`}
          position={[tree.x, 0, tree.z]}
          scale={tree.scale}
        />
      ))}

      {forest.bushes.map((bush, i) => (
        <GameBush
          key={`bush-${i}`}
          position={[bush.x, 0, bush.z]}
          scale={bush.scale}
        />
      ))}

      {forest.rocks.map((rock, i) => (
        <GameRock
          key={`rock-${i}`}
          position={[rock.x, 0, rock.z]}
          scale={rock.scale}
        />
      ))}

    </group>
  );
}

// ==========================================
// ПОЛЯНА
// ==========================================

export function GameMeadow({
  length = 220
}) {
  const meadow = useMemo(() => {
    const flowers = [];
    const grass = [];

    const colors = [
      "red",
      "yellow",
      "white",
      "purple"
    ];

    for (let i = 0; i < 115; i++) {
      flowers.push({
        x: seededRandom(i + 1500) * length,
        z: (seededRandom(i + 1700) - 0.5) * 66,
        color: colors[i % colors.length],
        scale: 0.55 + seededRandom(i + 1900) * 0.65
      });
    }

    for (let i = 0; i < 170; i++) {
      grass.push({
        x: seededRandom(i + 2100) * length,
        z: (seededRandom(i + 2300) - 0.5) * 66,
        scale: 0.5 + seededRandom(i + 2500) * 0.65,
        rotation: seededRandom(i + 2700) * Math.PI * 2
      });
    }

    return { flowers, grass };
  }, [length]);

  return (
    <group>

      {meadow.grass.map((item, i) => (
        <GrassTuft
          key={`grass-${i}`}
          position={[item.x, 0.02, item.z]}
          scale={item.scale}
          rotation={item.rotation}
        />
      ))}

      {meadow.flowers.map((flower, i) => (
        <GameFlower
          key={`flower-${i}`}
          position={[flower.x, 0.05, flower.z]}
          color={flower.color}
          scale={flower.scale}
        />
      ))}

    </group>
  );
        }
