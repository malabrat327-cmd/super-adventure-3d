import React, { useRef, useState, useMemo, useEffect } from "react";

import {
  Canvas,
  useFrame,
  useThree
} from "@react-three/fiber";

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
// ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ
// =====================================

function randomValue(seed) {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

// =====================================
// ЛАНДШАФТ
// =====================================

function Terrain() {
  const geometry = useMemo(() => {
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

      const flatArea = 1 - THREE.MathUtils.smoothstep(distance, 3, 7);
      height *= 1 - flatArea;

      const edge = THREE.MathUtils.smoothstep(distance, 20, 25);
      height -= edge * 3;

      position.setY(i, height);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial color="#4d9847" roughness={1} />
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
        <cylinderGeometry args={[25, 20, 4, 128]} />
        <meshStandardMaterial color="#62442f" roughness={1} />
      </mesh>

      <mesh position={[0, 2.05, 0]} receiveShadow>
        <cylinderGeometry args={[25, 25, 0.25, 128]} />
        <meshStandardMaterial color="#4b9144" roughness={1} />
      </mesh>

      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[23, 20, 1, 128]} />
        <meshStandardMaterial color="#79563a" />
      </mesh>
    </group>
  );
}

// =====================================
// ДЕРЕВЬЯ
// =====================================

function Tree({ position, scale = 1, seed = 1 }) {
  const crown = useRef();

  const leaves = useMemo(() => {
    const result = [];

    for (let i = 0; i < 18; i++) {
      const angle = randomValue(seed + i * 3) * Math.PI * 2;
      const radius = 0.35 + randomValue(seed + i * 7) * 0.85;
      const height = 2.5 + randomValue(seed + i * 11) * 1.5;
      const size = 0.48 + randomValue(seed + i * 13) * 0.35;

      result.push({
        x: Math.cos(angle) * radius,
        y: height,
        z: Math.sin(angle) * radius,
        size,
        color: [
          "#176b35",
          "#238a3f",
          "#319d49",
          "#47ad52",
          "#287d36"
        ][i % 5]
      });
    }

    return result;
  }, [seed]);

  useFrame((state) => {
    if (!crown.current) return;

    const time = state.clock.elapsedTime;

    crown.current.rotation.z =
      Math.sin(time * 0.6 + seed) * 0.025;

    crown.current.rotation.x =
      Math.cos(time * 0.45 + seed) * 0.018;
  });

  return (
    <group position={position} scale={scale}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.25,
              0.18,
              Math.sin(angle) * 0.25
            ]}
            rotation={[
              Math.cos(angle) * 0.35,
              0,
              Math.sin(angle) * 0.35
            ]}
            castShadow
          >
            <cylinderGeometry args={[0.09, 0.2, 0.8, 7]} />
            <meshStandardMaterial color="#704326" />
          </mesh>
        );
      })}

      <mesh castShadow position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.22, 0.38, 2.5, 12]} />
        <meshStandardMaterial color="#704326" roughness={1} />
      </mesh>

      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2;

        return (
          <mesh
            key={i}
            castShadow
            position={[
              Math.cos(angle) * 0.35,
              2.1,
              Math.sin(angle) * 0.35
            ]}
            rotation={[
              Math.cos(angle) * 0.55,
              0,
              Math.sin(angle) * 0.55
            ]}
          >
            <cylinderGeometry args={[0.07, 0.13, 1.15, 8]} />
            <meshStandardMaterial color="#704326" />
          </mesh>
        );
      })}

      <group ref={crown}>
        <mesh position={[0, 2.8, 0]} castShadow>
          <sphereGeometry args={[1.25, 24, 24]} />
          <meshStandardMaterial color="#176b35" roughness={0.95} />
        </mesh>

        <mesh position={[0, 3.45, 0]} castShadow>
          <sphereGeometry args={[1.05, 24, 24]} />
          <meshStandardMaterial color="#27883e" roughness={0.95} />
        </mesh>

        {leaves.map((leaf, index) => (
          <mesh
            key={index}
            position={[leaf.x, leaf.y, leaf.z]}
            scale={leaf.size}
            castShadow
          >
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={leaf.color} roughness={0.9} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// =====================================
// ТРАВА
// =====================================

function GrassField() {
  const mesh = useRef();
  const count = 650;

  const geometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.055, 0.42, 4);
    geo.translate(0, 0.2, 0);
    return geo;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!mesh.current) return;

    for (let i = 0; i < count; i++) {
      const angle = randomValue(i + 10) * Math.PI * 2;
      const radius = Math.sqrt(randomValue(i + 100)) * 21;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      dummy.position.set(x, 0.03, z);

      dummy.rotation.set(
        0,
        randomValue(i + 200) * Math.PI,
        (randomValue(i + 300) - 0.5) * 0.5
      );

      const size = 0.55 + randomValue(i + 400) * 0.8;

      dummy.scale.set(size, size, size);
      dummy.updateMatrix();

      mesh.current.setMatrixAt(i, dummy.matrix);
    }

    mesh.current.instanceMatrix.needsUpdate = true;
  }, [dummy]);

  return (
    <instancedMesh
      ref={mesh}
      args={[geometry, undefined, count]}
      castShadow
    >
      <meshStandardMaterial color="#65a947" roughness={1} />
    </instancedMesh>
  );
}

// =====================================
// ЦВЕТЫ
// =====================================

function Flower({ position, color = "#ffdc67" }) {
  const flower = useRef();

  useFrame((state) => {
    if (!flower.current) return;

    flower.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.08;
  });

  return (
    <group position={position} ref={flower}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 0.4, 6]} />
        <meshStandardMaterial color="#277b38" />
      </mesh>

      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.12,
              0.42,
              Math.sin(angle) * 0.12
            ]}
            scale={[0.11, 0.07, 0.16]}
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial color={color} roughness={0.7} />
          </mesh>
        );
      })}

      <mesh position={[0, 0.43, 0]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#ffb52e" />
      </mesh>
    </group>
  );
}

// =====================================
// КАМНИ
// =====================================

function Rock({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh rotation={[0.2, 0.5, 0.1]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color="#858b80" roughness={0.95} />
      </mesh>

      <mesh position={[0.15, 0.3, 0.1]} scale={0.5}>
        <dodecahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color="#a1a79a" roughness={1} />
      </mesh>
    </group>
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
  const geometry = new THREE.TubeGeometry(curve, 100, 1.15, 12, false);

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

    water.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.015;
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
        <circleGeometry args={[3.9, 96]} />
        <meshPhysicalMaterial
          color="#38bce8"
          transparent
          opacity={0.75}
          roughness={0.12}
          metalness={0.2}
        />
      </mesh>

      <Sparkles
        count={45}
        scale={[7, 0.5, 7]}
        size={2}
        speed={0.7}
        color="#c4f6ff"
      />
    </group>
  );
}

// =====================================
// ВОДОПАД
// =====================================

function Waterfall() {
  const waterRef = useRef();
  const streamRefs = useRef([]);
  const mistRef = useRef();

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");

    canvas.width = 256;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 256, 0);

    gradient.addColorStop(0, "#168fc0");
    gradient.addColorStop(0.3, "#8beeff");
    gradient.addColorStop(0.6, "#38bce8");
    gradient.addColorStop(1, "#0876a9");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 512);

    for (let i = 0; i < 90; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 512;

      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`;

      ctx.fillRect(
        x,
        y,
        1 + Math.random() * 3,
        12 + Math.random() * 45
      );
    }

    const tex = new THREE.CanvasTexture(canvas);

    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;

    return tex;
  }, []);

  useFrame((state, delta) => {
    if (waterRef.current) {
      texture.offset.y -= delta * 0.8;
    }

    streamRefs.current.forEach((stream, index) => {
      if (!stream) return;

      stream.position.y =
        Math.sin(state.clock.elapsedTime * 3 + index) * 0.08;
    });

    if (mistRef.current) {
      mistRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    }
  });

  return (
    <group position={[20, -1.7, -9]}>
      <mesh position={[-2.1, 0.2, 0]} rotation={[0, 0, 0.15]} castShadow>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#65796b" roughness={1} />
      </mesh>

      <mesh position={[2.1, 0.2, 0]} rotation={[0.2, 0, -0.15]} castShadow>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#526b5e" roughness={1} />
      </mesh>

      <mesh ref={waterRef} position={[0, 0, 0.5]}>
        <planeGeometry args={[3.8, 5, 1, 20]} />
        <meshPhysicalMaterial
          map={texture}
          color="#a4efff"
          transparent
          opacity={0.88}
          roughness={0.12}
          metalness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {Array.from({ length: 7 }).map((_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            streamRefs.current[index] = element;
          }}
          position={[-1.5 + index * 0.5, 0, 0.65]}
        >
          <boxGeometry args={[0.035, 4.8, 0.025]} />
          <meshBasicMaterial
            color="#d2faff"
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}

      <group ref={mistRef} position={[0, -2.2, 0.8]}>
        <Sparkles
          count={100}
          scale={[5, 1.5, 2]}
          size={3}
          speed={1.5}
          color="#c4f6ff"
        />

        <mesh position={[0, -0.2, 0]}>
          <circleGeometry args={[2.8, 64]} />
          <meshBasicMaterial
            color="#80eaff"
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>

      {Array.from({ length: 9 }).map((_, index) => {
        const angle = (index / 9) * Math.PI * 2;

        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) * 2.5,
              -2.6,
              Math.sin(angle) * 1.2
            ]}
            scale={[
              0.5 + (index % 3) * 0.2,
              0.45,
              0.55
            ]}
            castShadow
          >
            <dodecahedronGeometry args={[0.7, 1]} />
            <meshStandardMaterial color="#687d70" roughness={0.95} />
          </mesh>
        );
      })}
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
// ОЛЕНЬ
// =====================================

function Deer({ position = [-10, 0, -2] }) {
  const deer = useRef();
  const legs = useRef([]);
  const head = useRef();

  useFrame((state) => {
    if (!deer.current) return;

    const t = state.clock.elapsedTime;

    deer.current.position.set(
      position[0] + Math.sin(t * 0.28) * 3,
      0,
      position[2] + Math.cos(t * 0.28) * 2
    );

    deer.current.rotation.y =
      Math.atan2(
        Math.cos(t * 0.28) * 0.28 * 3,
        -Math.sin(t * 0.28) * 0.28 * 2
      );

    legs.current.forEach((leg, i) => {
      if (!leg) return;

      leg.rotation.x =
        Math.sin(t * 5 + i * Math.PI) * 0.35;
    });

    if (head.current) {
      head.current.rotation.x =
        Math.sin(t * 1.5) * 0.08;
    }
  });

  return (
    <group ref={deer} position={position}>

      <mesh position={[0, 1.25, 0]} castShadow>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshStandardMaterial color="#9a6035" roughness={0.9} />
      </mesh>

      <mesh position={[0, 1.35, 0.48]} castShadow>
        <sphereGeometry args={[0.48, 20, 20]} />
        <meshStandardMaterial color="#b77b49" />
      </mesh>

      <group ref={head} position={[0, 1.65, 0.55]}>

        <mesh
          position={[0, 0.38, 0.12]}
          rotation={[-0.35, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.22, 0.32, 0.9, 16]} />
          <meshStandardMaterial color="#a66a3c" />
        </mesh>

        <mesh position={[0, 0.88, 0.28]} castShadow>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#a66a3c" />
        </mesh>

        <mesh position={[0, 0.76, 0.61]}>
          <sphereGeometry args={[0.23, 20, 20]} />
          <meshStandardMaterial color="#d6a06d" />
        </mesh>

        <mesh position={[0, 0.75, 0.82]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color="#30231e" />
        </mesh>

        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.31, 0.92, 0.48]}
          >
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color="#17120e" />
          </mesh>
        ))}

        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.36, 1.12, 0.15]}
            rotation={[0, 0, side * 0.35]}
            scale={[0.13, 0.38, 0.1]}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color="#a66a3c" />
          </mesh>
        ))}

        {[-1, 1].map((side) => (
          <group
            key={side}
            position={[side * 0.22, 1.2, 0.12]}
          >
            <mesh
              position={[side * 0.12, 0.32, 0]}
              rotation={[0, 0, -side * 0.25]}
            >
              <cylinderGeometry args={[0.035, 0.065, 0.7, 8]} />
              <meshStandardMaterial color="#ead7ae" />
            </mesh>

            <mesh
              position={[side * 0.32, 0.48, 0]}
              rotation={[0, 0, -side * 0.9]}
            >
              <cylinderGeometry args={[0.015, 0.04, 0.4, 8]} />
              <meshStandardMaterial color="#ead7ae" />
            </mesh>

            <mesh
              position={[side * 0.02, 0.65, 0]}
              rotation={[0, 0, side * 0.3]}
            >
              <cylinderGeometry args={[0.015, 0.035, 0.35, 8]} />
              <meshStandardMaterial color="#ead7ae" />
            </mesh>
          </group>
        ))}

      </group>

      {[
        [-0.45, 0.9, -0.48],
        [0.45, 0.9, -0.48],
        [-0.45, 0.9, 0.48],
        [0.45, 0.9, 0.48]
      ].map((p, i) => (
        <group
          key={i}
          ref={(el) => {
            legs.current[i] = el;
          }}
          position={p}
        >
          <mesh position={[0, -0.42, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.065, 0.85, 10]} />
            <meshStandardMaterial color="#75452d" />
          </mesh>

          <mesh position={[0, -0.84, 0.04]}>
            <boxGeometry args={[0.19, 0.13, 0.25]} />
            <meshStandardMaterial color="#30251f" />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 1.35, -0.82]}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial color="#f0e4ca" />
      </mesh>

    </group>
  );
}

// =====================================
// КРОЛИК
// =====================================

function Rabbit({ position, phase = 0, color = "#d5c1a7" }) {
  const rabbit = useRef();
  const ears = useRef([]);

  useFrame((state) => {
    if (!rabbit.current) return;

    const t = state.clock.elapsedTime * 1.4 + phase;
    const hop = Math.abs(Math.sin(t * 2.2));

    rabbit.current.position.y = position[1] + hop * 0.65;

    rabbit.current.position.x =
      position[0] + Math.sin(t * 0.45) * 1.5;

    rabbit.current.position.z =
      position[2] + Math.cos(t * 0.45) * 1.5;

    rabbit.current.rotation.y =
      Math.sin(t * 0.45) * 0.7;

    rabbit.current.rotation.x = hop * 0.12;

    ears.current.forEach((ear, i) => {
      if (!ear) return;

      ear.rotation.z = Math.sin(t * 5 + i) * 0.12;
    });
  });

  return (
    <group ref={rabbit} position={position}>

      <mesh position={[0, 0.45, 0]} castShadow>
        <sphereGeometry args={[0.42, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh position={[0, 0.85, 0.28]} castShadow>
        <sphereGeometry args={[0.3, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {[-1, 1].map((side, i) => (
        <group
          key={side}
          ref={(el) => {
            ears.current[i] = el;
          }}
          position={[side * 0.14, 1.05, 0.25]}
        >
          <mesh
            position={[0, 0.3, 0]}
            rotation={[0, 0, side * 0.12]}
            scale={[0.12, 0.42, 0.09]}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color={color} />
          </mesh>

          <mesh
            position={[0, 0.3, 0.075]}
            scale={[0.065, 0.3, 0.025]}
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshStandardMaterial color="#e99caa" />
          </mesh>
        </group>
      ))}

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.2, 0.9, 0.52]}
        >
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#17120e" />
        </mesh>
      ))}

      <mesh position={[0, 0.78, 0.57]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#ef8caa" />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.25, 0.18, 0.3]}
          scale={[0.18, 0.12, 0.23]}
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}

      <mesh position={[0, 0.48, -0.4]}>
        <sphereGeometry args={[0.17, 12, 12]} />
        <meshStandardMaterial color="#fff2df" />
      </mesh>

    </group>
  );
}

// =====================================
// СЛИЗЕНЬ-ПРОТИВНИК
// =====================================

function Slime({ position, phase = 0 }) {
  const slime = useRef();
  const eyes = useRef();

  useFrame((state) => {
    if (!slime.current) return;

    const t = state.clock.elapsedTime * 0.9 + phase;

    const x = Math.sin(t) * 2.4;
    const z = Math.cos(t * 0.7) * 1.5;

    const jump = Math.abs(Math.sin(t * 3));

    slime.current.position.set(
      position[0] + x,
      0.35 + jump * 0.35,
      position[2] + z
    );

    slime.current.rotation.y = Math.sin(t) * 0.8;

    slime.current.scale.set(
      1 + jump * 0.15,
      1 - jump * 0.2,
      1 + jump * 0.15
    );

    if (eyes.current) {
      eyes.current.scale.y = 1 - jump * 0.15;
    }
  });

  return (
    <group ref={slime} position={position}>

      <mesh position={[0, 0.45, 0]} castShadow>
        <sphereGeometry args={[0.62, 32, 24]} />
        <meshPhysicalMaterial
          color="#35c96c"
          roughness={0.2}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#087a32"
          emissiveIntensity={0.18}
        />
      </mesh>

      <group ref={eyes} position={[0, 0.55, 0.51]}>

        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.2, 0.08, 0]}>
            <mesh>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>

            <mesh position={[0, 0, 0.105]}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshStandardMaterial color="#14251a" />
            </mesh>

            <mesh position={[0.025, 0.035, 0.16]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

      </group>

      <mesh position={[0, 0.3, 0.58]}>
        <boxGeometry args={[0.18, 0.035, 0.035]} />
        <meshBasicMaterial color="#174a2a" />
      </mesh>

      <mesh
        position={[-0.35, 0.72, 0.35]}
        rotation={[0, 0, 0.5]}
        scale={[0.12, 0.3, 0.04]}
      >
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial
          color="#d5ffdf"
          transparent
          opacity={0.65}
        />
      </mesh>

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
          ref={(element) => {
            particles.current[index] = element;
          }}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            ref={(element) => {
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
// МОНЕТЫ
// =====================================

function Coin({ position, index, onCollect }) {
  const ref = useRef();
  const collected = useRef(false);
  const burstPosition = useRef(new THREE.Vector3());
  const [showBurst, setShowBurst] = useState(false);

  const { scene } = useThree();

  useFrame((state) => {
    if (!ref.current || collected.current) return;

    ref.current.rotation.y = state.clock.elapsedTime * 2.5;

    ref.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 2 + index) * 0.2;

    const container = scene.getObjectByName("adventure-player");

    if (!container || !container.children.length) return;

    const player = container.children[0];

    const playerPosition = new THREE.Vector3();
    const coinPosition = new THREE.Vector3();

    player.getWorldPosition(playerPosition);
    ref.current.getWorldPosition(coinPosition);

    playerPosition.y += 1;

    if (playerPosition.distanceTo(coinPosition) < 1.35) {
      collected.current = true;
      burstPosition.current.copy(coinPosition);

      ref.current.visible = false;

      setShowBurst(true);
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
        <CoinBurst position={burstPosition.current.toArray()} />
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

    ref.current.rotation.y = state.clock.elapsedTime * 0.8;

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

    target.current.set(p.x + 9, p.y + 7, p.z + 11);

    camera.position.lerp(
      target.current,
      1 - Math.exp(-4 * dt)
    );

    look.current.set(p.x, p.y + 1.2, p.z);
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

      <ambientLight intensity={0.65} />

      <hemisphereLight
        skyColor="#b8e7ff"
        groundColor="#53633a"
        intensity={1}
      />

      <directionalLight
        position={[10, 18, 8]}
        intensity={2.3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={70}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />

      {/* ОСТРОВ */}

      <IslandBase />
      <Terrain />
      <GrassField />
      <Path />
      <Lake />
      <Waterfall />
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
          seed={index + 10}
          scale={0.85 + (index % 3) * 0.18}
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

      {/* ЖИВОТНЫЕ */}

      <Deer position={[-10, 0, -2]} />

      <Rabbit
        position={[-4, 0, 6]}
        phase={0}
        color="#d5c1a7"
      />

      <Rabbit
        position={[7, 0, 5]}
        phase={2}
        color="#ffffff"
      />

      <Rabbit
        position={[-8, 0, 2]}
        phase={4}
        color="#b98c65"
      />

      {/* ПРОТИВНИКИ */}

      <Slime position={[5, 0, -6]} phase={0} />
      <Slime position={[-6, 0, -10]} phase={2} />
      <Slime position={[13, 0, 5]} phase={4} />

      {/* ЦВЕТЫ */}

      <Flower position={[-3, 0, -2]} color="#ffdc67" />
      <Flower position={[-4, 0, -3]} color="#ff8bb8" />
      <Flower position={[5, 0, 3]} color="#ffffff" />
      <Flower position={[6, 0, 4]} color="#ffdc67" />
      <Flower position={[-8, 0, 5]} color="#ff8bb8" />
      <Flower position={[9, 0, 2]} color="#ffffff" />
      <Flower position={[3, 0, -10]} color="#ffdc67" />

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
        count={140}
        scale={[45, 10, 45]}
        size={2}
        speed={0.35}
        color="#fff2b5"
      />

      {/* ТЕНИ */}

      <ContactShadows
        position={[0, 0.15, 0]}
        opacity={0.4}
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

export default function GameScene({
  move,
  onCoinCollect
}) {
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
