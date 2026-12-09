import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Player({
  position = [0, 0.25, 2.5],
  move = { x: 0, z: 0, jump: false }
}) {
  const group = useRef();
  const body = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();

  const velocity = useRef(new THREE.Vector3());
  const verticalSpeed = useRef(0);
  const grounded = useRef(true);
  const previousJump = useRef(false);
  const walkTime = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;

    const dt = Math.min(delta, 0.05);

    const inputX = move?.x || 0;
    const inputZ = move?.z || 0;
    const inputLength = Math.sqrt(
      inputX * inputX + inputZ * inputZ
    );

    const moving = inputLength > 0.08;

    const targetX = moving ? inputX / Math.max(1, inputLength) * 5 : 0;
    const targetZ = moving ? inputZ / Math.max(1, inputLength) * 5 : 0;

    velocity.current.x = THREE.MathUtils.damp(
      velocity.current.x,
      targetX,
      moving ? 9 : 12,
      dt
    );

    velocity.current.z = THREE.MathUtils.damp(
      velocity.current.z,
      targetZ,
      moving ? 9 : 12,
      dt
    );

    group.current.position.x += velocity.current.x * dt;
    group.current.position.z += velocity.current.z * dt;

    // Ограничение движения границами острова
    const distance = Math.sqrt(
      group.current.position.x ** 2 +
      group.current.position.z ** 2
    );

    if (distance > 6.8) {
      const angle = Math.atan2(
        group.current.position.z,
        group.current.position.x
      );

      group.current.position.x = Math.cos(angle) * 6.8;
      group.current.position.z = Math.sin(angle) * 6.8;
    }

    // Поворот героя в направлении движения
    if (moving) {
      const angle = Math.atan2(inputX, inputZ);
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        angle,
        10,
        dt
      );
    }

    // Прыжок
    if (move?.jump && !previousJump.current && grounded.current) {
      verticalSpeed.current = 7;
      grounded.current = false;
    }

    previousJump.current = !!move?.jump;

    if (!grounded.current) {
      verticalSpeed.current -= 18 * dt;
      group.current.position.y += verticalSpeed.current * dt;

      if (group.current.position.y <= position[1]) {
        group.current.position.y = position[1];
        verticalSpeed.current = 0;
        grounded.current = true;
      }
    }

    // Анимация движения
    if (moving) {
      walkTime.current += dt * 11;
    }

    const swing = moving
      ? Math.sin(walkTime.current) * 0.65
      : 0;

    if (leftArm.current) {
      leftArm.current.rotation.x = swing;
    }

    if (rightArm.current) {
      rightArm.current.rotation.x = -swing;
    }

    if (leftLeg.current) {
      leftLeg.current.rotation.x = -swing;
    }

    if (rightLeg.current) {
      rightLeg.current.rotation.x = swing;
    }

    // Дыхание и движение головы
    const breathing = Math.sin(state.clock.elapsedTime * 2) * 0.025;

    if (body.current) {
      body.current.position.y = 0.95 + breathing;
    }

    if (head.current) {
      head.current.position.y = 1.75 + breathing;
    }
  });

  return (
    <group ref={group} position={position}>

      {/* Тень */}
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

      {/* Энергетический знак */}
      <mesh position={[0, 1.05, 0.29]}>
        <sphereGeometry args={[0.19, 24, 24]} />
        <meshStandardMaterial
          color="#8cffbc"
          emissive="#20ff91"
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
            args={[
              0.33,
              24,
              16,
              0,
              Math.PI * 2,
              0,
              Math.PI / 2
            ]}
          />
          <meshStandardMaterial color="#493020" />
        </mesh>

        {/* Глаза */}
        <mesh position={[-0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#17252b" />
        </mesh>

        <mesh position={[0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#17252b" />
        </mesh>
      </group>

      {/* Левая рука */}
      <group ref={leftArm} position={[-0.4, 1.15, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#167b55" />
        </mesh>
      </group>

      {/* Правая рука */}
      <group ref={rightArm} position={[0.4, 1.15, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#167b55" />
        </mesh>
      </group>

      {/* Левая нога */}
      <group ref={leftLeg} position={[-0.19, 0.48, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <capsuleGeometry args={[0.13, 0.3, 6, 12]} />
          <meshStandardMaterial color="#263d69" />
        </mesh>
        <mesh position={[0, -0.37, 0.08]}>
          <boxGeometry args={[0.25, 0.13, 0.38]} />
          <meshStandardMaterial color="#182b45" />
        </mesh>
      </group>

      {/* Правая нога */}
      <group ref={rightLeg} position={[0.19, 0.48, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <capsuleGeometry args={[0.13, 0.3, 6, 12]} />
          <meshStandardMaterial color="#263d69" />
        </mesh>
        <mesh position={[0, -0.37, 0.08]}>
          <boxGeometry args={[0.25, 0.13, 0.38]} />
          <meshStandardMaterial color="#182b45" />
        </mesh>
      </group>

    </group>
  );
}
