import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Player({ position = [0, 0.25, 2.5] }) {
  const group = useRef();
  const body = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;

    const t = state.clock.elapsedTime;

    // Дыхание персонажа
    const breathing = Math.sin(t * 2) * 0.025;

    if (body.current) {
      body.current.position.y = 0.95 + breathing;
    }

    if (head.current) {
      head.current.position.y = 1.75 + breathing;
      head.current.rotation.y = Math.sin(t * 0.7) * 0.08;
    }

    // Лёгкая анимация рук и ног
    const walking = Math.sin(t * 4) * 0.08;

    if (leftArm.current) leftArm.current.rotation.x = walking;
    if (rightArm.current) rightArm.current.rotation.x = -walking;
    if (leftLeg.current) leftLeg.current.rotation.x = -walking;
    if (rightLeg.current) rightLeg.current.rotation.x = walking;
  });

  return (
    <group ref={group} position={position}>

      {/* Тень под ногами */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.62, 0]}
      >
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial
          color="#071b16"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Тело */}
      <mesh ref={body} position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.34, 0.55, 8, 16]} />
        <meshStandardMaterial
          color="#167b55"
          roughness={0.65}
        />
      </mesh>

      {/* Эмблема на груди */}
      <mesh position={[0, 1.05, 0.29]}>
        <sphereGeometry args={[0.19, 24, 24]} />
        <meshStandardMaterial
          color="#8cffbc"
          metalness={0.2}
          roughness={0.3}
          emissive="#167b55"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Голова */}
      <group ref={head} position={[0, 1.75, 0]}>

        <mesh>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial color="#f0bd86" />
        </mesh>

        {/* Волосы */}
        <mesh position={[0, 0.19, -0.04]}>
          <sphereGeometry
            args={[0.33, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshStandardMaterial color="#493020" />
        </mesh>

        {/* Левый глаз */}
        <mesh position={[-0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#17252b" />
        </mesh>

        {/* Правый глаз */}
        <mesh position={[0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial color="#17252b" />
        </mesh>

        {/* Улыбка */}
        <mesh position={[0, -0.12, 0.31]}>
          <sphereGeometry args={[0.055, 16, 12]} />
          <meshStandardMaterial color="#8c4434" />
        </mesh>

      </group>

      {/* Левая рука */}
      <group ref={leftArm} position={[-0.42, 1.2, 0]}>
        <mesh>
          <capsuleGeometry args={[0.12, 0.48, 6, 12]} />
          <meshStandardMaterial color="#16865d" />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color="#f0bd86" />
        </mesh>
      </group>

      {/* Правая рука */}
      <group ref={rightArm} position={[0.42, 1.2, 0]}>
        <mesh>
          <capsuleGeometry args={[0.12, 0.48, 6, 12]} />
          <meshStandardMaterial color="#16865d" />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color="#f0bd86" />
        </mesh>
      </group>

      {/* Левая нога */}
      <group ref={leftLeg} position={[-0.19, 0.48, 0]}>
        <mesh>
          <capsuleGeometry args={[0.13, 0.35, 6, 12]} />
          <meshStandardMaterial color="#263e65" />
        </mesh>
        <mesh position={[0, -0.28, 0.08]}>
          <boxGeometry args={[0.28, 0.17, 0.42]} />
          <meshStandardMaterial color="#17252d" />
        </mesh>
      </group>

      {/* Правая нога */}
      <group ref={rightLeg} position={[0.19, 0.48, 0]}>
        <mesh>
          <capsuleGeometry args={[0.13, 0.35, 6, 12]} />
          <meshStandardMaterial color="#263e65" />
        </mesh>
        <mesh position={[0, -0.28, 0.08]}>
          <boxGeometry args={[0.28, 0.17, 0.42]} />
          <meshStandardMaterial color="#17252d" />
        </mesh>
      </group>

    </group>
  );
}
