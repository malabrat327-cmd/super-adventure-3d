import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Player({ position = [0, 0.7, 2.5] }) {
  const group = useRef();
  const body = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();

  const clock = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;

    clock.current += delta;

    const t = clock.current;

    // Плавная анимация дыхания
    const breathing = Math.sin(t * 2) * 0.025;

    if (body.current) {
      body.current.position.y = 0.95 + breathing;
    }

    if (head.current) {
      head.current.position.y = 1.75 + breathing;
      head.current.rotation.y = Math.sin(t * 0.7) * 0.08;
    }

    // Лёгкое покачивание рук и ног
    const walking = Math.sin(t * 8) * 0.08;

    if (leftArm.current) {
      leftArm.current.rotation.x = walking;
    }

    if (rightArm.current) {
      rightArm.current.rotation.x = -walking;
    }

    if (leftLeg.current) {
      leftLeg.current.rotation.x = -walking;
    }

    if (rightLeg.current) {
      rightLeg.current.rotation.x = walking;
    }
  });

  return (
    <group ref={group} position={position}>

      {/* Тень под персонажем */}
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

      {/* Грудная деталь */}
      <mesh position={[0, 1.05, 0.29]}>
        <sphereGeometry args={[0.19, 24, 24]} />
        <meshStandardMaterial
          color="#8cffbc"
          metalness={0.2}
          roughness={0.3}
        />
      </mesh>

      {/* Голова */}
      <group ref={head} position={[0, 1.75, 0]}>
        <mesh>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial
            color="#f0bd86"
            roughness={0.5}
          />
        </mesh>

        {/* Волосы */}
        <mesh position={[0, 0.19, -0.04]}>
          <sphereGeometry
            args={[0.33, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshStandardMaterial color="#493020" />
        </mesh>

        {/* Левый глаз */}
        <mesh position={[-0.12, 0.02, 0.295]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        <mesh position={[-0.12, 0.02, 0.34]}>
          <sphereGeometry args={[0.027, 16, 16]} />
          <meshBasicMaterial color="#172b35" />
        </mesh>

        {/* Правый глаз */}
        <mesh position={[0.12, 0.02, 0.295]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0.12, 0.02, 0.34]}>
          <sphereGeometry args={[0.027, 16, 16]} />
          <meshBasicMaterial color="#172b35" />
        </mesh>

        {/* Улыбка */}
        <mesh position={[0, -0.12, 0.31]}>
          <boxGeometry args={[0.12, 0.025, 0.025]} />
          <meshBasicMaterial color="#633a2b" />
        </mesh>
      </group>

      {/* Левая рука */}
      <mesh
        ref={leftArm}
        position={[-0.43, 1.05, 0]}
      >
        <capsuleGeometry args={[0.105, 0.43, 6, 12]} />
        <meshStandardMaterial color="#f0bd86" />
      </mesh>

      {/* Правая рука */}
      <mesh
        ref={rightArm}
        position={[0.43, 1.05, 0]}
      >
        <capsuleGeometry args={[0.105, 0.43, 6, 12]} />
        <meshStandardMaterial color="#f0bd86" />
      </mesh>

      {/* Левая нога */}
      <mesh
        ref={leftLeg}
        position={[-0.18, 0.38, 0]}
      >
        <capsuleGeometry args={[0.13, 0.38, 6, 12]} />
        <meshStandardMaterial color="#243f78" />
      </mesh>

      {/* Правая нога */}
      <mesh
        ref={rightLeg}
        position={[0.18, 0.38, 0]}
      >
        <capsuleGeometry args={[0.13, 0.38, 6, 12]} />
        <meshStandardMaterial color="#243f78" />
      </mesh>

      {/* Обувь */}
      <mesh position={[-0.18, 0.12, 0.09]}>
        <boxGeometry args={[0.28, 0.16, 0.4]} />
        <meshStandardMaterial color="#f5c34f" />
      </mesh>

      <mesh position={[0.18, 0.12, 0.09]}>
        <boxGeometry args={[0.28, 0.16, 0.4]} />
        <meshStandardMaterial color="#f5c34f" />
      </mesh>

    </group>
  );
}
