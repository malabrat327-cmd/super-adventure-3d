import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Hero3D({
  position = [0, 0, 0],
  move = {},
  power = "normal"
}) {
  const hero = useRef();
  const body = useRef();
  const head = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const leftArm = useRef();
  const rightArm = useRef();

  const velocity = useRef(0);
  const verticalSpeed = useRef(0);
  const grounded = useRef(true);

  const jumpPower = power === "super" ? 13 : 10;
  const speed = power === "fast" ? 10 : 7;

  useFrame((state, delta) => {
    if (!hero.current) return;

    const dt = Math.min(delta, 0.04);
    const direction = move?.x || 0;

    // ДВИЖЕНИЕ
    hero.current.position.x += direction * speed * dt;

    // ПОВОРОТ
    if (direction > 0.05) {
      hero.current.rotation.y = 0;
    }

    if (direction < -0.05) {
      hero.current.rotation.y = Math.PI;
    }

    // ПРЫЖОК
    if (move?.jump && grounded.current) {
      verticalSpeed.current = jumpPower;
      grounded.current = false;
    }

    // ГРАВИТАЦИЯ
    verticalSpeed.current -= 25 * dt;

    hero.current.position.y +=
      verticalSpeed.current * dt;

    // ЗЕМЛЯ
    if (hero.current.position.y <= position[1]) {
      hero.current.position.y = position[1];

      verticalSpeed.current = 0;
      grounded.current = true;
    }

    const running = Math.abs(direction) > 0.05;
    const time = state.clock.elapsedTime;

    // АНИМАЦИЯ НОГ
    if (leftLeg.current && rightLeg.current) {
      const swing = running
        ? Math.sin(time * 13) * 0.65
        : 0;

      leftLeg.current.rotation.x = swing;
      rightLeg.current.rotation.x = -swing;
    }

    // АНИМАЦИЯ РУК
    if (leftArm.current && rightArm.current) {
      const swing = running
        ? Math.sin(time * 13) * 0.5
        : 0;

      leftArm.current.rotation.x = -swing;
      rightArm.current.rotation.x = swing;
    }

    // ПОДПРЫГИВАНИЕ ТЕЛА
    if (body.current) {
      body.current.position.y = running
        ? Math.abs(Math.sin(time * 13)) * 0.06
        : 0;
    }

    // НАКЛОН В ПРЫЖКЕ
    if (head.current) {
      head.current.rotation.z =
        grounded.current
          ? 0
          : Math.sin(time * 5) * 0.05;
    }
  });

  return (
    <group
      ref={hero}
      name="adventure-player"
      position={position}
    >
      <group ref={body}>

        {/* ТУЛОВИЩЕ */}
        <mesh
          position={[0, 0.95, 0]}
          castShadow
        >
          <capsuleGeometry args={[0.34, 0.5, 8, 16]} />

          <meshStandardMaterial
            color={power === "super" ? "#ffbd25" : "#e6332a"}
            roughness={0.7}
          />
        </mesh>

        {/* ГОЛОВА */}
        <group ref={head} position={[0, 1.58, 0]}>

          <mesh castShadow>
            <sphereGeometry args={[0.4, 32, 24]} />

            <meshStandardMaterial
              color="#ffc58f"
              roughness={0.8}
            />
          </mesh>

          {/* ГЛАЗА */}
          <mesh position={[-0.15, 0.05, 0.34]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[0.15, 0.05, 0.34]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="white" />
          </mesh>

          <mesh position={[-0.15, 0.05, 0.4]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#222222" />
          </mesh>

          <mesh position={[0.15, 0.05, 0.4]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#222222" />
          </mesh>

          {/* НОС */}
          <mesh position={[0, -0.1, 0.39]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color="#f3a878" />
          </mesh>

          {/* КЕПКА */}
          <mesh position={[0, 0.32, 0]}>
            <sphereGeometry
              args={[0.43, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshStandardMaterial color="#e52b25" />
          </mesh>

          <mesh position={[0, 0.24, 0.18]}>
            <boxGeometry args={[0.58, 0.1, 0.42]} />
            <meshStandardMaterial color="#b91f1c" />
          </mesh>

        </group>

        {/* ЛЕВАЯ РУКА */}
        <group
          ref={leftArm}
          position={[-0.4, 1.15, 0]}
        >
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.13, 0.3, 6, 12]} />
            <meshStandardMaterial color="#e6332a" />
          </mesh>

          <mesh position={[0, -0.42, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#ffc58f" />
          </mesh>
        </group>

        {/* ПРАВАЯ РУКА */}
        <group
          ref={rightArm}
          position={[0.4, 1.15, 0]}
        >
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.13, 0.3, 6, 12]} />
            <meshStandardMaterial color="#e6332a" />
          </mesh>

          <mesh position={[0, -0.42, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#ffc58f" />
          </mesh>
        </group>

        {/* НОГИ */}
        <group
          ref={leftLeg}
          position={[-0.18, 0.48, 0]}
        >
          <mesh position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.14, 0.3, 6, 12]} />
            <meshStandardMaterial color="#3158a3" />
          </mesh>

          <mesh position={[0, -0.38, 0.1]}>
            <boxGeometry args={[0.32, 0.18, 0.42]} />
            <meshStandardMaterial color="#63351e" />
          </mesh>
        </group>

        <group
          ref={rightLeg}
          position={[0.18, 0.48, 0]}
        >
          <mesh position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.14, 0.3, 6, 12]} />
            <meshStandardMaterial color="#3158a3" />
          </mesh>

          <mesh position={[0, -0.38, 0.1]}>
            <boxGeometry args={[0.32, 0.18, 0.42]} />
            <meshStandardMaterial color="#63351e" />
          </mesh>
        </group>

      </group>
    </group>
  );
}
