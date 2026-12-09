import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PLAYER_SPEED = 7;
const JUMP_POWER = 10;
const GRAVITY = 25;

const GROUND_TOP = 0.47;
const FOOT_OFFSET = 0.62;
const PLAYER_WIDTH = 0.38;

// Кирпичные блоки и блоки с вопросами
const BLOCKS = [
  [12, 3.1, 1],
  [13, 3.1, 1],
  [14, 3.1, 1],
  [28, 3.1, 1],
  [29, 3.1, 1],
  [45, 3.1, 1],
  [46, 3.1, 1],
  [47, 3.1, 1],
  [75, 3.1, 1],
  [76, 3.1, 1],
  [110, 3.1, 1],
  [111, 3.1, 1],
  [140, 3.1, 1],
  [141, 3.1, 1],
  [170, 3.1, 1],
  [171, 3.1, 1],
  [18, 3.2, 1.1],
  [32, 3.2, 1.1],
  [60, 3.2, 1.1],
  [85, 3.2, 1.1],
  [130, 3.2, 1.1],
  [160, 3.2, 1.1],
  [190, 3.2, 1.1]
];

export default function Player({
  position = [0, 1.09, 2.5],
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

    const dt = Math.min(delta, 0.035);

    const player = group.current;
    const inputX = THREE.MathUtils.clamp(
      move?.x || 0,
      -1,
      1
    );

    const moving = Math.abs(inputX) > 0.08;

    // =================================
    // ГОРИЗОНТАЛЬНОЕ ДВИЖЕНИЕ
    // =================================

    const oldX = player.position.x;

    velocityX.current = THREE.MathUtils.damp(
      velocityX.current,
      moving ? inputX * PLAYER_SPEED : 0,
      moving ? 10 : 14,
      dt
    );

    player.position.x += velocityX.current * dt;

    // =================================
    // СТОЛКНОВЕНИЯ С БЛОКАМИ СБОКУ
    // =================================

    const playerBottom =
      player.position.y - FOOT_OFFSET;

    const playerTop =
      player.position.y + 2.35;

    for (const [blockX, blockY, size] of BLOCKS) {
      const blockLeft = blockX - size / 2;
      const blockRight = blockX + size / 2;
      const blockBottom = blockY - 0.5;
      const blockTop = blockY + 0.5;

      const verticalOverlap =
        playerTop > blockBottom &&
        playerBottom < blockTop;

      if (!verticalOverlap) continue;

      const crossedFromLeft =
        oldX + PLAYER_WIDTH <= blockLeft &&
        player.position.x + PLAYER_WIDTH > blockLeft;

      const crossedFromRight =
        oldX - PLAYER_WIDTH >= blockRight &&
        player.position.x - PLAYER_WIDTH < blockRight;

      if (crossedFromLeft) {
        player.position.x = blockLeft - PLAYER_WIDTH;
        velocityX.current = 0;
      }

      if (crossedFromRight) {
        player.position.x = blockRight + PLAYER_WIDTH;
        velocityX.current = 0;
      }
    }

    // =================================
    // ПОВОРОТ ПЕРСОНАЖА
    // =================================

    if (moving) {
      const targetRotation =
        inputX > 0 ? Math.PI / 2 : -Math.PI / 2;

      player.rotation.y = THREE.MathUtils.damp(
        player.rotation.y,
        targetRotation,
        12,
        dt
      );
    }

    // =================================
    // ПРЫЖОК
    // =================================

    if (
      move?.jump &&
      !previousJump.current &&
      grounded.current
    ) {
      verticalSpeed.current = JUMP_POWER;
      grounded.current = false;
    }

    previousJump.current = !!move?.jump;

    // =================================
    // ВЕРТИКАЛЬНАЯ ФИЗИКА
    // =================================

    const oldBottom =
      player.position.y - FOOT_OFFSET;

    if (!grounded.current) {
      verticalSpeed.current -= GRAVITY * dt;

      player.position.y += verticalSpeed.current * dt;
    }

    const newBottom =
      player.position.y - FOOT_OFFSET;

    let landingHeight = GROUND_TOP;

    // Проверяем приземление на блоки
    for (const [blockX, blockY, size] of BLOCKS) {
      const blockLeft = blockX - size / 2;
      const blockRight = blockX + size / 2;
      const blockTop = blockY + 0.5;

      const overlapsX =
        player.position.x + PLAYER_WIDTH > blockLeft &&
        player.position.x - PLAYER_WIDTH < blockRight;

      const fallingOntoBlock =
        verticalSpeed.current <= 0 &&
        oldBottom >= blockTop - 0.12 &&
        newBottom <= blockTop;

      if (overlapsX && fallingOntoBlock) {
        landingHeight = Math.max(
          landingHeight,
          blockTop
        );
      }
    }

    // Приземление
    if (newBottom <= landingHeight) {
      player.position.y = landingHeight + FOOT_OFFSET;
      verticalSpeed.current = 0;
      grounded.current = true;
    } else {
      grounded.current = false;
    }

    // =================================
    // УДАР ГОЛОВОЙ О БЛОКИ
    // =================================

    if (verticalSpeed.current > 0) {
      const oldTop = oldBottom + 2.35;
      const newTop = newBottom + 2.35;

      for (const [blockX, blockY, size] of BLOCKS) {
        const blockLeft = blockX - size / 2;
        const blockRight = blockX + size / 2;
        const blockBottom = blockY - 0.5;

        const overlapsX =
          player.position.x + PLAYER_WIDTH > blockLeft &&
          player.position.x - PLAYER_WIDTH < blockRight;

        if (
          overlapsX &&
          oldTop <= blockBottom &&
          newTop >= blockBottom
        ) {
          player.position.y =
            blockBottom - 2.35 + FOOT_OFFSET;

          verticalSpeed.current = 0;
          break;
        }
      }
    }

    // =================================
    // ОГРАНИЧЕНИЕ ГЛУБИНЫ
    // =================================

    player.position.z = position[2];

    // =================================
    // АНИМАЦИЯ БЕГА
    // =================================

    if (moving && grounded.current) {
      walkTime.current += dt * 13;
    }

    const swing =
      moving && grounded.current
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

    // Анимация прыжка
    if (!grounded.current) {
      if (leftLeg.current) {
        leftLeg.current.rotation.x = -0.5;
      }

      if (rightLeg.current) {
        rightLeg.current.rotation.x = 0.5;
      }
    }

    // Наклон при беге
    if (body.current) {
      body.current.rotation.z =
        moving && grounded.current ? -inputX * 0.08 : 0;

      body.current.position.y =
        0.95 + Math.sin(state.clock.elapsedTime * 3) * 0.025;
    }

    if (head.current) {
      head.current.position.y =
        1.75 + Math.sin(state.clock.elapsedTime * 3) * 0.025;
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

        <mesh position={[0, 0.19, -0.04]}>
          <sphereGeometry
            args={[0.33, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshStandardMaterial color="#493020" />
        </mesh>

        <mesh position={[-0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#17252b" />
        </mesh>

        <mesh position={[0.12, 0.02, 0.29]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#17252b" />
        </mesh>
      </group>

      {/* РУКИ */}
      <group ref={leftArm} position={[-0.4, 1.15, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#167b55" />
        </mesh>
      </group>

      <group ref={rightArm} position={[0.4, 1.15, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <capsuleGeometry args={[0.11, 0.38, 6, 12]} />
          <meshStandardMaterial color="#167b55" />
        </mesh>
      </group>

      {/* НОГИ */}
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
