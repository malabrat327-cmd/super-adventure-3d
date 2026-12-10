import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ========================================
// ФИЗИКА ПЕРСОНАЖА
// ========================================

const PLAYER_SPEED = 7;
const JUMP_POWER = 14;
const GRAVITY = 24;

const GROUND_TOP = 0;

const PLAYER_HEIGHT = 1.95;
const PLAYER_HALF_WIDTH = 0.43;

// ========================================
// КИРПИЧНЫЕ БЛОКИ
// Координаты совпадают с GameScene.jsx
// ========================================

const BLOCK_POSITIONS = [
  [12, 2.2],
  [13, 2.2],
  [14, 2.2],

  [17, 2.2],

  [19, 2.2],
  [20, 2.2],
  [21, 2.2],

  [30, 2.2],

  [32, 2.2],
  [33, 2.2],

  [46, 2.2],

  [48, 2.2],
  [49, 2.2],
  [50, 2.2],

  [58, 2.2],

  [60, 2.2],
  [61, 2.2],

  [76, 2.2],

  [78, 2.2],
  [79, 2.2],

  [105, 2.2],
  [106, 2.2],
  [107, 2.2],

  [155, 2.2],
  [156, 2.2]
];

const BLOCKS = BLOCK_POSITIONS.map(([x, y]) => ({
  left: x - 0.5,
  right: x + 0.5,
  bottom: y - 0.5,
  top: y + 0.5
}));

// ========================================
// ТРУБЫ
// ========================================

const PIPES = [
  { x: 25, height: 2.3 },
  { x: 42, height: 3.2 },
  { x: 68, height: 2.5 },
  { x: 91, height: 3.3 },
  { x: 112, height: 2.5 },
  { x: 145, height: 3.2 },
  { x: 180, height: 2.5 }
];

const PIPE_COLLISIONS = PIPES.map(pipe => ({
  left: pipe.x - 0.95,
  right: pipe.x + 0.95,
  bottom: 0,
  top: pipe.height + 0.19
}));

// ========================================
// ОБЩИЙ СПИСОК ПРЕПЯТСТВИЙ
// ========================================

const OBSTACLES = [
  ...BLOCKS,
  ...PIPE_COLLISIONS
];

// ========================================
// ПЕРСОНАЖ
// ========================================

export default function Player({
  position = [0, 0, 0],
  move = { x: 0, z: 0, jump: false }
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

    const dt = Math.min(delta, 0.033);

    const player = group.current;

    const direction = THREE.MathUtils.clamp(
      move?.x || 0,
      -1,
      1
    );

    // ==================================
    // СОХРАНЯЕМ СТАРЫЕ КООРДИНАТЫ
    // ==================================

    const previousX = player.position.x;
    const previousY = player.position.y;

    // ==================================
    // ПОВОРОТ ПЕРСОНАЖА
    // ==================================

    if (direction > 0.05) {
      player.rotation.y = 0;
    }

    if (direction < -0.05) {
      player.rotation.y = Math.PI;
    }

    // ==================================
    // ПРЫЖОК
    // ==================================

    if (move?.jump && grounded.current) {
      velocityY.current = JUMP_POWER;
      grounded.current = false;
    }

    // ==================================
    // ГРАВИТАЦИЯ
    // ==================================

    velocityY.current -= GRAVITY * dt;

    player.position.y += velocityY.current * dt;

    grounded.current = false;

    // ==================================
    // ДВИЖЕНИЕ ПО ГОРИЗОНТАЛИ
    // ==================================

    let nextX =
      previousX + direction * PLAYER_SPEED * dt;

    // Не разрешаем выходить за начало уровня

    nextX = Math.max(
      PLAYER_HALF_WIDTH,
      nextX
    );

    // ==================================
    // СТОЛКНОВЕНИЯ С ПРЕПЯТСТВИЯМИ
    // ==================================

    for (const obstacle of OBSTACLES) {
      const playerBottom = player.position.y;
      const playerTop = playerBottom + PLAYER_HEIGHT;

      const verticalOverlap =
        playerTop > obstacle.bottom + 0.01 &&
        playerBottom < obstacle.top - 0.01;

      if (!verticalOverlap) continue;

      const playerLeft =
        nextX - PLAYER_HALF_WIDTH;

      const playerRight =
        nextX + PLAYER_HALF_WIDTH;

      const horizontalOverlap =
        playerRight > obstacle.left &&
        playerLeft < obstacle.right;

      if (!horizontalOverlap) continue;

      // Движение вправо

      if (direction > 0) {
        nextX =
          obstacle.left - PLAYER_HALF_WIDTH;
      }

      // Движение влево

      if (direction < 0) {
        nextX =
          obstacle.right + PLAYER_HALF_WIDTH;
      }
    }

    player.position.x = nextX;

    // ==================================
    // ВЕРТИКАЛЬНЫЕ СТОЛКНОВЕНИЯ
    // ==================================

    const currentY = player.position.y;

    const previousFeet = previousY;

    const previousHead =
      previousY + PLAYER_HEIGHT;

    const currentHead =
      currentY + PLAYER_HEIGHT;

    const playerLeft =
      player.position.x - PLAYER_HALF_WIDTH;

    const playerRight =
      player.position.x + PLAYER_HALF_WIDTH;

    for (const obstacle of OBSTACLES) {

      const horizontalOverlap =
        playerRight > obstacle.left &&
        playerLeft < obstacle.right;

      if (!horizontalOverlap) continue;

      // ------------------------------
      // ПРИЗЕМЛЕНИЕ НА ПРЕПЯТСТВИЕ
      // ------------------------------

      if (
        velocityY.current <= 0 &&
        previousFeet >= obstacle.top - 0.04 &&
        currentY <= obstacle.top
      ) {
        player.position.y = obstacle.top;

        velocityY.current = 0;

        grounded.current = true;
      }

      // ------------------------------
      // УДАР ГОЛОВОЙ
      // ------------------------------

      if (
        velocityY.current > 0 &&
        previousHead <= obstacle.bottom + 0.04 &&
        currentHead >= obstacle.bottom
      ) {
        player.position.y =
          obstacle.bottom - PLAYER_HEIGHT;

        velocityY.current = 0;
      }
    }

    // ==================================
    // СТОЛКНОВЕНИЕ С ЗЕМЛЁЙ
    // ==================================

    if (player.position.y <= GROUND_TOP) {
      player.position.y = GROUND_TOP;

      velocityY.current = 0;

      grounded.current = true;
    }

    // ==================================
    // АНИМАЦИЯ ПЕРСОНАЖА
    // ==================================

    const moving = Math.abs(direction) > 0.05;

    const time = state.clock.elapsedTime;

    const runningSpeed = 12;

    // Корпус

    if (body.current) {
      body.current.position.y = moving
        ? Math.abs(
            Math.sin(time * runningSpeed)
          ) * 0.055
        : 0;

      body.current.rotation.z = moving
        ? Math.sin(time * runningSpeed) * 0.025
        : 0;
    }

    // Ноги

    if (leftLeg.current && rightLeg.current) {
      const swing = moving
        ? Math.sin(time * runningSpeed) * 0.65
        : 0;

      leftLeg.current.rotation.x = swing;

      rightLeg.current.rotation.x = -swing;
    }

    // Руки

    if (leftArm.current && rightArm.current) {
      const swing = moving
        ? Math.sin(time * runningSpeed) * 0.5
        : 0;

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

          <meshStandardMaterial
            color="#e63932"
            roughness={0.55}
          />
        </mesh>

        {/* ГОЛОВА */}

        <mesh position={[0, 1.48, 0]} castShadow>
          <sphereGeometry args={[0.38, 32, 32]} />

          <meshStandardMaterial color="#ffc58f" />
        </mesh>

        {/* ШАПКА */}

        <mesh position={[0, 1.78, 0]} castShadow>
          <sphereGeometry
            args={[
              0.39,
              32,
              16,
              0,
              Math.PI * 2,
              0,
              Math.PI / 2
            ]}
          />

          <meshStandardMaterial color="#e52b25" />
        </mesh>

        <mesh position={[0, 1.68, 0.17]} castShadow>
          <boxGeometry args={[0.58, 0.1, 0.42]} />

          <meshStandardMaterial color="#c91e1e" />
        </mesh>

        {/* ГЛАЗА */}

        <mesh position={[0.14, 1.49, 0.32]}>
          <sphereGeometry args={[0.065, 16, 16]} />

          <meshStandardMaterial color="white" />
        </mesh>

        <mesh position={[0.16, 1.49, 0.375]}>
          <sphereGeometry args={[0.032, 16, 16]} />

          <meshStandardMaterial color="#222222" />
        </mesh>

        {/* НОС */}

        <mesh position={[0.02, 1.39, 0.37]}>
          <sphereGeometry args={[0.09, 16, 16]} />

          <meshStandardMaterial color="#ffc58f" />
        </mesh>

        {/* ЛЕВАЯ РУКА */}

        <group ref={leftArm} position={[-0.39, 1.02, 0]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.12, 0.3, 5, 10]} />

            <meshStandardMaterial color="#e63932" />
          </mesh>

          <mesh position={[0, -0.39, 0]}>
            <sphereGeometry args={[0.13, 16, 16]} />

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
            <sphereGeometry args={[0.13, 16, 16]} />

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
