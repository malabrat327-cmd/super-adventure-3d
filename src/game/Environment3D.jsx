import React, { useMemo } from "react";
import * as THREE from "three";

// ==========================================
// МАТЕРИАЛЫ
// ==========================================

const materials = {
  grass: new THREE.MeshStandardMaterial({
    color: "#4caa35",
    roughness: 1
  }),

  darkGrass: new THREE.MeshStandardMaterial({
    color: "#277d35",
    roughness: 1
  }),

  trunk: new THREE.MeshStandardMaterial({
    color: "#754322",
    roughness: 1
  }),

  leaves: new THREE.MeshStandardMaterial({
    color: "#208b39",
    roughness: 1
  }),

  leavesLight: new THREE.MeshStandardMaterial({
    color: "#42b94b",
    roughness: 1
  }),

  stone: new THREE.MeshStandardMaterial({
    color: "#888d91",
    roughness: 0.9
  }),

  water: new THREE.MeshStandardMaterial({
    color: "#31bde8",
    roughness: 0.15,
    metalness: 0.15,
    transparent: true,
    opacity: 0.85
  }),

  flowerRed: new THREE.MeshStandardMaterial({
    color: "#ff5268"
  }),

  flowerYellow: new THREE.MeshStandardMaterial({
    color: "#ffdb35"
  }),

  flowerWhite: new THREE.MeshStandardMaterial({
    color: "#ffffff"
  })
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

      <mesh
        position={[0, 1.1, 0]}
        material={materials.trunk}
        castShadow
      >
        <cylinderGeometry args={[0.22, 0.34, 2.2, 10]} />
      </mesh>

      <mesh
        position={[0, 2.5, 0]}
        material={materials.leaves}
        castShadow
      >
        <sphereGeometry args={[1.15, 16, 14]} />
      </mesh>

      <mesh
        position={[-0.65, 2.15, 0.2]}
        material={materials.leavesLight}
        castShadow
      >
        <sphereGeometry args={[0.72, 14, 12]} />
      </mesh>

      <mesh
        position={[0.65, 2.25, 0.15]}
        material={materials.leaves}
        castShadow
      >
        <sphereGeometry args={[0.8, 14, 12]} />
      </mesh>

      <mesh
        position={[0, 3.2, 0]}
        material={materials.leavesLight}
        castShadow
      >
        <sphereGeometry args={[0.58, 14, 12]} />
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
    <mesh
      position={position}
      scale={scale}
      material={materials.stone}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[0.8, 1]} />
    </mesh>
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
    color === "yellow"
      ? materials.flowerYellow
      : color === "white"
      ? materials.flowerWhite
      : materials.flowerRed;

  return (
    <group position={position} scale={scale}>

      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.035, 0.045, 0.5, 7]} />
        <meshStandardMaterial color="#238c35" />
      </mesh>

      <mesh
        position={[0, 0.53, 0]}
        material={flowerMaterial}
      >
        <sphereGeometry args={[0.16, 12, 12]} />
      </mesh>

      {[0, 1, 2, 3].map(i => (
        <mesh
          key={i}
          position={[
            Math.cos(i * Math.PI / 2) * 0.13,
            0.53,
            Math.sin(i * Math.PI / 2) * 0.13
          ]}
          material={flowerMaterial}
        >
          <sphereGeometry args={[0.09, 10, 10]} />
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
        <meshStandardMaterial color="white" />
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
        <coneGeometry args={[8, 12, 5]} />
      </mesh>

      <mesh
        position={[0, 9.2, 0]}
      >
        <coneGeometry args={[3, 3.5, 5]} />

        <meshStandardMaterial color="#eaf7ff" />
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

      <mesh
        position={[0, 2, 0]}
        rotation={[0, 0, 0]}
      >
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
// ЛЕС
// ==========================================

export function GameForest({
  length = 220
}) {
  const trees = useMemo(() => {
    return Array.from({ length: 35 }, (_, i) => ({
      x: i * (length / 35),
      z: i % 2 === 0 ? -5 : 5,
      scale: 0.75 + Math.random() * 0.45
    }));
  }, [length]);

  return (
    <group>
      {trees.map((tree, i) => (
        <GameTree
          key={i}
          position={[tree.x, 0, tree.z]}
          scale={tree.scale}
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
  const flowers = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      x: Math.random() * length,
      z: (Math.random() - 0.5) * 6,
      color: ["red", "yellow", "white"][i % 3],
      scale: 0.6 + Math.random() * 0.5
    }));
  }, [length]);

  return (
    <group>
      {flowers.map((flower, i) => (
        <GameFlower
          key={i}
          position={[flower.x, 0.05, flower.z]}
          color={flower.color}
          scale={flower.scale}
        />
      ))}
    </group>
  );
}
