import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

// ========================================
// МАТЕРИАЛЫ
// ========================================

const brickMaterial = {
  color: "#A94725",
  roughness: 0.78
};

const mortarMaterial = {
  color: "#54291F",
  roughness: 0.95
};

// ========================================
// КИРПИЧНЫЙ БЛОК
// ========================================

export function BrickBlock({
  position = [0, 2, 0],
  scale = 1,
  broken = false
}) {
  if (broken) return null;

  const bricks = [
    [-0.25, 0.34, 0.47, 0.27],
    [0.25, 0.34, 0.47, 0.27],

    [0, 0, 0.96, 0.29],

    [-0.25, -0.34, 0.47, 0.27],
    [0.25, -0.34, 0.47, 0.27]
  ];

  return (
    <group position={position} scale={scale}>

      {/* Основа */}

      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />
        <meshStandardMaterial {...mortarMaterial} />
      </mesh>

      {/* Лицевая кладка */}

      {bricks.map((brick, i) => (
        <mesh
          key={i}
          position={[brick[0], brick[1], 0.415]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[brick[2], brick[3], 0.045]}
          />

          <meshStandardMaterial
            color={i % 2 === 0 ? "#B85B32" : "#A94725"}
            roughness={0.78}
          />
        </mesh>
      ))}

      {/* Верхний кант */}

      <mesh position={[0, 0.485, 0]}>
        <boxGeometry args={[1, 0.03, 0.82]} />

        <meshStandardMaterial color="#D17A45" />
      </mesh>

      {/* Боковая грань */}

      <mesh position={[0.505, 0, 0]}>
        <boxGeometry args={[0.025, 0.94, 0.72]} />

        <meshStandardMaterial color="#75331F" />
      </mesh>

      {/* Нижний кант */}

      <mesh position={[0, -0.49, 0]}>
        <boxGeometry args={[0.96, 0.025, 0.81]} />

        <meshStandardMaterial color="#71331F" />
      </mesh>

    </group>
  );
}

// ========================================
// ВОПРОСИТЕЛЬНЫЙ БЛОК
// ========================================

export function QuestionBlock({
  position = [0, 2, 0],
  scale = 1,
  active = true
}) {
  const symbol = useRef();
  const glow = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (symbol.current) {
      symbol.current.rotation.z =
        Math.sin(time * 2.5) * 0.045;
    }

    if (glow.current && active) {
      glow.current.material.emissiveIntensity =
        0.18 + Math.sin(time * 3) * 0.08;
    }
  });

  const color = active ? "#FFBD25" : "#777777";

  return (
    <group position={position} scale={scale}>

      {/* Основной корпус */}

      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />

        <meshStandardMaterial
          color={color}
          roughness={0.38}
          metalness={0.18}
          emissive={active ? "#9A5000" : "#222222"}
          emissiveIntensity={0.16}
        />
      </mesh>

      {/* Внутренняя золотая панель */}

      <mesh position={[0, 0, 0.414]}>
        <boxGeometry args={[0.78, 0.78, 0.035]} />

        <meshStandardMaterial
          color={active ? "#FFD96A" : "#666666"}
          metalness={0.2}
          roughness={0.4}
        />
      </mesh>

      {/* Внешняя рамка */}

      {[
        [0, 0.44, 1, 0.09],
        [0, -0.44, 1, 0.09],
        [-0.44, 0, 0.09, 0.82],
        [0.44, 0, 0.09, 0.82]
      ].map((item, i) => (
        <mesh
          key={i}
          position={[item[0], item[1], 0.445]}
        >
          <boxGeometry args={[item[2], item[3], 0.07]} />

          <meshStandardMaterial
            color="#FFE38B"
            metalness={0.3}
            roughness={0.35}
          />
        </mesh>
      ))}

      {/* Светящиеся углы */}

      {[
        [-0.37, 0.37],
        [0.37, 0.37],
        [-0.37, -0.37],
        [0.37, -0.37]
      ].map((p, i) => (
        <mesh
          key={i}
          position={[p[0], p[1], 0.49]}
        >
          <sphereGeometry args={[0.055, 12, 12]} />

          <meshStandardMaterial
            color="#FFF4BC"
            emissive="#FFB51C"
            emissiveIntensity={active ? 0.7 : 0}
          />
        </mesh>
      ))}

      {/* Знак вопроса */}

      <group ref={symbol} position={[0, 0.02, 0.49]}>

        {/* Верхняя дуга */}

        <mesh
          position={[0, 0.15, 0]}
          rotation={[0, 0, -0.15]}
        >
          <torusGeometry args={[0.145, 0.052, 12, 32, Math.PI * 1.65]} />

          <meshStandardMaterial
            color="#FFFFFF"
            roughness={0.25}
          />
        </mesh>

        {/* Центральная часть */}

        <mesh
          position={[0.105, -0.015, 0]}
          rotation={[0, 0, -0.35]}
        >
          <capsuleGeometry args={[0.047, 0.18, 8, 12]} />

          <meshStandardMaterial color="white" />
        </mesh>

        {/* Нижняя точка */}

        <mesh position={[0.02, -0.29, 0]}>
          <sphereGeometry args={[0.065, 16, 16]} />

          <meshStandardMaterial color="white" />
        </mesh>

      </group>

      {/* Дополнительное свечение */}

      <mesh
        ref={glow}
        position={[0, 0, 0.43]}
      >
        <boxGeometry args={[0.65, 0.65, 0.015]} />

        <meshStandardMaterial
          color="#FFD44C"
          transparent
          opacity={0.08}
          emissive="#FFB000"
          emissiveIntensity={0.2}
        />
      </mesh>

    </group>
  );
}

// ========================================
// КАМЕННЫЙ БЛОК
// ========================================

export function SolidBlock({
  position = [0, 0, 0],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>

      {/* Каменная основа */}

      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />

        <meshStandardMaterial
          color="#737D89"
          roughness={0.92}
        />
      </mesh>

      {/* Верхняя поверхность */}

      <mesh position={[0, 0.505, 0]} castShadow>
        <boxGeometry args={[0.96, 0.045, 0.76]} />

        <meshStandardMaterial
          color="#B4BEC7"
          roughness={0.85}
        />
      </mesh>

      {/* Передняя каменная панель */}

      <mesh position={[0, 0, 0.412]}>
        <boxGeometry args={[0.94, 0.94, 0.025]} />

        <meshStandardMaterial
          color="#818B98"
          roughness={0.95}
        />
      </mesh>

      {/* Горизонтальный шов */}

      <mesh position={[0, 0, 0.435]}>
        <boxGeometry args={[0.94, 0.035, 0.025]} />

        <meshStandardMaterial color="#454D59" />
      </mesh>

      {/* Вертикальные швы */}

      <mesh position={[-0.22, 0.25, 0.435]}>
        <boxGeometry args={[0.035, 0.44, 0.025]} />

        <meshStandardMaterial color="#454D59" />
      </mesh>

      <mesh position={[0.22, -0.25, 0.435]}>
        <boxGeometry args={[0.035, 0.44, 0.025]} />

        <meshStandardMaterial color="#454D59" />
      </mesh>

      {/* Декоративные каменные трещины */}

      <mesh
        position={[-0.32, 0.25, 0.455]}
        rotation={[0, 0, -0.55]}
      >
        <boxGeometry args={[0.035, 0.22, 0.015]} />

        <meshStandardMaterial color="#454D59" />
      </mesh>

      <mesh
        position={[0.3, -0.25, 0.455]}
        rotation={[0, 0, 0.65]}
      >
        <boxGeometry args={[0.035, 0.2, 0.015]} />

        <meshStandardMaterial color="#454D59" />
      </mesh>

      {/* Боковая грань */}

      <mesh position={[0.505, 0, 0]}>
        <boxGeometry args={[0.025, 0.94, 0.72]} />

        <meshStandardMaterial color="#555F6B" />
      </mesh>

    </group>
  );
}

// ========================================
// СЕКРЕТНЫЙ БЛОК
// ========================================

export function HiddenBlock({
  position = [0, 2, 0],
  scale = 1,
  visible = false
}) {
  if (!visible) return null;

  return (
    <group position={position} scale={scale}>

      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />

        <meshStandardMaterial
          color="#A66B35"
          roughness={0.75}
        />
      </mesh>

      <mesh position={[0, 0, 0.415]}>
        <boxGeometry args={[0.78, 0.78, 0.035]} />

        <meshStandardMaterial
          color="#E6B66D"
          roughness={0.6}
        />
      </mesh>

      <mesh position={[0, 0, 0.445]}>
        <boxGeometry args={[0.55, 0.055, 0.025]} />

        <meshStandardMaterial color="#80502C" />
      </mesh>

    </group>
  );
}

// ========================================
// РЯД КИРПИЧЕЙ
// ========================================

export function BrickRow({
  position = [0, 0, 0],
  count = 5,
  spacing = 1
}) {
  return (
    <group position={position}>

      {Array.from({ length: count }).map((_, index) => (
        <BrickBlock
          key={index}
          position={[index * spacing, 0, 0]}
        />
      ))}

    </group>
  );
}
