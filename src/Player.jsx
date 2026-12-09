import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PLAYER_SPEED = 7;
const JUMP_POWER = 11;
const GRAVITY = 27;

const GROUND_TOP = 0;
const PLAYER_HEIGHT = 1.65;
const PLAYER_WIDTH = 0.65;

// Координаты блоков должны совпадать с GameScene.jsx
const BLOCKS = [
  { x: 12, y: 2.2, w: 1, h: 1 },
  { x: 13, y: 2.2, w: 1, h: 1 },
  { x: 14, y: 2.2, w: 1, h: 1 },

  { x: 19, y: 2.2, w: 1, h: 1 },
  { x: 20, y: 2.2, w: 1, h: 1 },
  { x: 21, y: 2.2, w: 1, h: 1 },

  { x: 32, y: 2.2, w: 1, h: 1 },
  { x: 33, y: 2.2, w: 1, h: 1 },

  { x: 48, y: 2.2, w: 1, h: 1 },
  { x: 49, y: 2.2, w: 1, h: 1 },
  { x: 50, y: 2.2, w: 1, h: 1 },

  { x: 60, y: 2.2, w: 1, h: 1 },
  { x: 61, y: 2.2, w: 1, h: 1 },

  { x: 78, y: 2.2, w: 1, h: 1 },
  { x: 79, y: 2.2, w: 1, h: 1 },
];

export default function Player({
  position = [0, 0, 0],
  move = { x: 0, z: 0, jump: false },
}) {
  const group = useRef();
  const body = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const leftArm = useRef();
  const rightArm = useRef();

  const velocityY = useRef(0);
  const grounded = useRef(true);

  useFrame((state, delta) => {
    if (!group.current) return;

    const dt = Math.min(delta, 0.04);
    const player = group.current;

    // ДВИЖЕНИЕ ВПЕРЁД И НАЗАД
    const direction = move?.x || 0;

    player.position.x += direction * PLAYER_SPEED * dt;

    if (player.position.x < 0) {
      player.position.x = 0;
    }

    // ПОВОРОТ ПЕРСОНАЖА
    if (direction > 0.05) {
      player.rotation.y = 0;
    } else if (direction < -0.05) {
      player.rotation.y = Math.PI;
    }

    // ПРЫЖОК
    if (move?.jump && grounded.current) {
      velocityY.current = JUMP_POWER;
      grounded.current = false;
    }

    // ГРАВИТАЦИЯ
    const previousY = player.position.y;

    velocityY.current -= GRAVITY * dt;
    player.position.y += velocityY.current * dt;

    // ЗЕМЛЯ
    if (player.position.y <= GROUND_TOP) {
      player.position.y = GROUND_TOP;
      velocityY.current = 0;
      grounded.current = true;
    }

    // СТОЛКНОВЕНИЯ С БЛОКАМИ
    for (const block of BLOCKS) {
      const blockLeft = block.x - block.w / 2;
      const blockRight = block.x + block.w / 2;
      const blockBottom = block.y - block.h / 2;
      const blockTop = block.y + block.h / 2;

      const playerLeft = player.position.x - PLAYER_WIDTH / 2;
      const playerRight = player.position.x + PLAYER_WIDTH / 2;

      const horizontalOverlap =
        playerRight > blockLeft &&
        playerLeft < blockRight;

      // Приземление на блок
      if (
        horizontalOverlap &&
        velocityY.current <= 0 &&
        previousY >= blockTop &&
        player.position.y <= blockTop
      ) {
        player.position.y = blockTop;
        velocityY.current = 0;
        grounded.current = true;
      }

      // Удар головой о блок
      const previousHead = previousY + PLAYER_HEIGHT;
      const currentHead = player.position.y + PLAYER_HEIGHT;

      if (
        horizontalOverlap &&
        velocityY.current > 0 &&
        previousHead <= blockBottom &&
        currentHead >= blockBottom
      ) {
        player.position.y = blockBottom - PLAYER_HEIGHT;
        velocityY.current = 0;
      }

      // Боковое столкновение с блоком
      const verticalOverlap =
        player.position.y < blockTop &&
        player.position.y + PLAYER_HEIGHT > blockBottom;

      if (verticalOverlap && horizontalOverlap) {
        if (direction > 0) {
          player.position.x = blockLeft - PLAYER_WIDTH / 2;
        } else if (direction < 0) {
          player.position.x = blockRight + PLAYER_WIDTH / 2;
        }
      }
    }

    // АНИМАЦИЯ БЕГА
    const moving = Math.abs(direction) > 0.05;
    const time = state.clock.elapsedTime;

    if (body.current) {
      body.current.position.y = moving
        ? Math.abs(Math.sin(time * 12)) * 0.06
        : 0;
    }

    if (leftLeg.current && rightLeg.current) {
      const swing = moving ? Math.sin(time * 12) * 0.65 : 0;

      leftLeg.current.rotation.x = swing;
      rightLeg.current.rotation.x = -swing;
    }

    if (leftArm.current && rightArm.current) {
      const swing = moving ? Math.sin(time * 12) * 0.5 : 0;

      leftArm.current.rotation.x = -swing;
      rightArm.current.rotation.x = swing;
    }
  });

  return (
    <group
      ref={group}
      name="adventure-player"
      position={position}
    >
      <group ref={body}>

        {/* ТЕЛО */}
        <mesh position={[0, 0.88, 0]} castShadow>
          <capsuleGeometry args={[0.34, 0.48, 6, 12]} />
          <meshStandardMaterial color="#e63932" roughness={0.65} />
        </mesh>

        {/* ГОЛОВА */}
        <mesh position={[0, 1.48, 0]} castShadow>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#ffc58f" roughness={0.7} />
        </mesh>

        {/* ШАПКА */}
        <mesh position={[0, 1.78, 0]} castShadow>
          <sphereGeometry
            args={[0.39, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshStandardMaterial color="#e52b25" />
        </mesh>

        <mesh position={[0, 1.68, 0.17]} castShadow>
          <boxGeometry args={[0.58, 0.1, 0.42]} />
          <meshStandardMaterial color="#c91e1e" />
        </mesh>

        {/* ГЛАЗА */}
        <mesh position={[0.14, 1.49, 0.32]}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0.16, 1.49, 0.375]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshStandardMaterial color="#222222" />
        </mesh>

        {/* НОС */}
        <mesh position={[0.02, 1.39, 0.37]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color="#ffc58f" />
        </mesh>

        {/* ЛЕВАЯ РУКА */}
        <group ref={leftArm} position={[-0.39, 1.02, 0]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.12, 0.3, 5, 10]} />
            <meshStandardMaterial color="#e63932" />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <sphereGeometry args={[0.13, 12, 12]} />
            <meshStandardMaterial color="#ffc58f" />
          </mesh>
        </group>

        {/* ПРАВАЯ РУКА */}
        <group ref={rightArm} position={[0.39, 1.02, 0]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.12, 0.3, 5, 10]} />
            <meshStandardMaterial color="#e63932" />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <sphereGeometry args={[0.13, 12, 12]} />
            <meshStandardMaterial color="#ffc58f" />
          </mesh>
        </group>

        {/* ЛЕВАЯ НОГА */}
        <group ref={leftLeg} position={[-0.18, 0.43, 0]}>
          <mesh position={[0, -0.17, 0]} castShadow>
            <capsuleGeometry args={[0.14, 0.28, 5, 10]} />
            <meshStandardMaterial color="#3156a5" />
          </mesh>
          <mesh position={[0, -0.35, 0.08]} castShadow>
            <boxGeometry args={[0.3, 0.17, 0.4]} />
            <meshStandardMaterial color="#63351e" />
          </mesh>
        </group>

        {/* ПРАВАЯ НОГА */}
        <group ref={rightLeg} position={[0.18, 0.43, 0]}>
          <mesh position={[0, -0.17, 0]} castShadow>
            <capsuleGeometry args={[0.14, 0.28, 5, 10]} />
            <meshStandardMaterial color="#3156a5" />
          </mesh>
          <mesh position={[0, -0.35, 0.08]} castShadow>
            <boxGeometry args={[0.3, 0.17, 0.4]} />
            <meshStandardMaterial color="#63351e" />
          </mesh>
        </group>

      </group>
    </group>
  );
}
