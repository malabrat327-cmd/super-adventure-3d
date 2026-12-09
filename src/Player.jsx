import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PLAYER_SPEED = 7;
const JUMP_POWER = 9;
const GRAVITY = 24;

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

  const velocityX = useRef(0);
  const verticalSpeed = useRef(0);

  const grounded = useRef(true);
  const previousJump = useRef(false);
  const walkTime = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;

    const dt = Math.min(delta, 0.04);

    // ДВИЖЕНИЕ ТОЛЬКО ПО ГОРИЗОНТАЛИ
    const inputX = THREE.MathUtils.clamp(
      move?.x || 0,
      -1,
      1
    );

    const moving = Math.abs(inputX) > 0.08;

    const targetSpeed = inputX * PLAYER_SPEED;

    velocityX.current = THREE.MathUtils.damp(
      velocityX.current,
      targetSpeed,
      moving ? 10 : 13,
      dt
    );

    group.current.position.x += velocityX.current * dt;

    // ЗАПРЕЩАЕМ УХОДИТЬ В ГЛУБИНУ
    group.current.position.z = position[2];

    // ПОВОРОТ В СТОРОНУ ДВИЖЕНИЯ
    if (moving) {
      const targetRotation = inputX > 0
        ? Math.PI / 2
        : -Math.PI / 2;

      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        targetRotation,
        12,
        dt
      );
    }

    // ПРЫЖОК
    if (
      move?.jump &&
      !previousJump.current &&
      grounded.current
    ) {
      verticalSpeed.current = JUMP_POWER;
      grounded.current = false;
    }

    previousJump.current = !!move?.jump;

    // ГРАВИТАЦИЯ
    if (!grounded.current) {
      verticalSpeed.current -= GRAVITY * dt;

      group.current.position.y +=
        verticalSpeed.current * dt;

      if (group.current.position.y <= position[1]) {
        group.current.position.y = position[1];
        verticalSpeed.current = 0;
        grounded.current = true;
      }
    }

    // АНИМАЦИЯ БЕГА
    if (moving && grounded.current) {
      walkTime.current += dt * 13;
    }

    const swing = moving && grounded.current
      ? Math.sin(walkTime.current) * 0.8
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

    // НАКЛОН ПРИ БЕГЕ
    if (body.current) {
      body.current.rotation.z = moving && grounded.current
        ? -inputX * 0.08
        : 0;
    }

    // ДЫХАНИЕ
    const breathing =
      Math.sin(state.clock.elapsedTime * 3) * 0.025;

    if (body.current) {
      body.current.position.y = 0.95 + breathing;
    }

    if (head.current) {
      head.current.position.y = 1.75 + breathing;
    }
  });

  return (
    <group ref={group} position={position}>

      {/* ТЕНЬ */}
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

      {/* ТЕЛО */}
      <mesh ref={body} position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.34, 0.55, 8, 16]} />
        <meshStandardMaterial
          color="#167b55"
          roughness={0.65}
        />
      </mesh>

      {/* ЭНЕРГЕТИЧЕСКИЙ ЗНАК */}
      <mesh position={[0, 1.05, 0.29]}>
        <sphereGeometry args={[0.19, 24, 24]} />
        <meshStandardMaterial
          color="#8cffbc"
          emissive="#20ff91"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* ГОЛОВА */}
      <group ref={head} position={[0, 1.75, 0]}>

        <mesh>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial color="#f0bd86" />
        </mesh>

        {/* ВОЛОСЫ */}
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

        {/* ГЛАЗА */}
        <mesh position={[-0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#17252b" />
        </mesh>

        <mesh position={[0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#17252b" />
        </mesh>

      </group>

      {/* ЛЕВАЯ РУКА */}
      <group ref={leftArm} position={[-0.4, 1.15, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#167b55" />
        </mesh>
      </group>

      {/* ПРАВАЯ РУКА */}
      <group ref={rightArm} position={[0.4, 1.15, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#167b55" />
        </mesh>
      </group>

      {/* ЛЕВАЯ НОГА */}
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

      {/* ПРАВАЯ НОГА */}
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
