import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

// =====================================
// КИРПИЧНЫЙ БЛОК
// =====================================

export function BrickBlock({
  position = [0, 2, 0],
  scale = 1,
  broken = false
}) {
  if (broken) return null;

  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />
        <meshStandardMaterial
          color="#A94D2D"
          roughness={0.85}
        />
      </mesh>

      {/* Горизонтальная линия */}
      <mesh position={[0, 0, 0.411]}>
        <boxGeometry args={[0.96, 0.045, 0.025]} />
        <meshStandardMaterial color="#65301F" />
      </mesh>

      {/* Вертикальные швы */}
      <mesh position={[-0.17, 0.25, 0.415]}>
        <boxGeometry args={[0.045, 0.48, 0.025]} />
        <meshStandardMaterial color="#65301F" />
      </mesh>

      <mesh position={[0.25, -0.25, 0.415]}>
        <boxGeometry args={[0.045, 0.48, 0.025]} />
        <meshStandardMaterial color="#65301F" />
      </mesh>
    </group>
  );
}

// =====================================
// ВОПРОСИТЕЛЬНЫЙ БЛОК
// =====================================

export function QuestionBlock({
  position = [0, 2, 0],
  scale = 1,
  active = true
}) {
  const symbol = useRef();
  const block = useRef();

  useFrame((state) => {
    if (!symbol.current || !block.current) return;

    symbol.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 2) * 0.08;

    if (active) {
      block.current.position.y =
        Math.sin(state.clock.elapsedTime * 2) * 0.025;
    }
  });

  return (
    <group position={position} scale={scale}>
      <group ref={block}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1, 1, 0.8]} />
          <meshStandardMaterial
            color={active ? "#F5A623" : "#777777"}
            metalness={0.15}
            roughness={0.55}
            emissive={active ? "#8C4500" : "#222222"}
            emissiveIntensity={active ? 0.15 : 0}
          />
        </mesh>

        {/* Внутренняя рамка */}
        <mesh position={[0, 0, 0.415]}>
          <boxGeometry args={[0.82, 0.82, 0.025]} />
          <meshStandardMaterial
            color={active ? "#FFD45A" : "#555555"}
          />
        </mesh>

        {/* Знак вопроса */}
        <group ref={symbol} position={[0, 0, 0.445]}>
          {/* Верхняя дуга */}
          <mesh position={[0, 0.13, 0]}>
            <torusGeometry args={[0.16, 0.055, 12, 24, Math.PI]} />
            <meshStandardMaterial
              color={active ? "#FFFFFF" : "#999999"}
            />
          </mesh>

          <mesh position={[0.15, 0.02, 0]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[0.08, -0.12, 0]}>
            <boxGeometry args={[0.07, 0.2, 0.07]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[0.04, -0.28, 0]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="white" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

// =====================================
// КАМЕННЫЙ БЛОК
// =====================================

export function SolidBlock({
  position = [0, 0, 0],
  scale = 1
}) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 0.8]} />
        <meshStandardMaterial
          color="#777C86"
          roughness={0.95}
        />
      </mesh>

      {/* Верхняя поверхность */}
      <mesh position={[0, 0.505, 0]}>
        <boxGeometry args={[0.94, 0.035, 0.75]} />
        <meshStandardMaterial color="#A5AAB2" />
      </mesh>

      {/* Каменные швы */}
      <mesh position={[0, 0, 0.41]}>
        <boxGeometry args={[0.96, 0.045, 0.025]} />
        <meshStandardMaterial color="#454A52" />
      </mesh>

      <mesh position={[0.2, 0.25, 0.42]}>
        <boxGeometry args={[0.04, 0.45, 0.025]} />
        <meshStandardMaterial color="#454A52" />
      </mesh>

      <mesh position={[-0.2, -0.25, 0.42]}>
        <boxGeometry args={[0.04, 0.45, 0.025]} />
        <meshStandardMaterial color="#454A52" />
      </mesh>
    </group>
  );
}

// =====================================
// СЕКРЕТНЫЙ БЛОК
// =====================================

export function HiddenBlock({
  position = [0, 2, 0],
  scale = 1,
  visible = false
}) {
  if (!visible) return null;

  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1, 1, 0.8]} />
        <meshStandardMaterial
          color="#B98245"
          roughness={0.9}
          transparent
          opacity={0.85}
        />
      </mesh>

      <mesh position={[0, 0, 0.415]}>
        <boxGeometry args={[0.75, 0.75, 0.025]} />
        <meshStandardMaterial
          color="#E8C18A"
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

// =====================================
// РЯД КИРПИЧЕЙ
// =====================================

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
