import React, { useRef, useState } from "react";

export default function Joystick({ onMove }) {
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const activePointer = useRef(null);
  const base = useRef(null);

  const radius = 45;

  function updatePosition(event) {
    if (!base.current) return;

    const rect = base.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let x = event.clientX - centerX;
    let y = event.clientY - centerY;

    const distance = Math.sqrt(x * x + y * y);

    if (distance > radius) {
      x = (x / distance) * radius;
      y = (y / distance) * radius;
    }

    setKnob({ x, y });

    onMove?.({
      x: x / radius,
      z: y / radius
    });
  }

  function handlePointerDown(event) {
    event.preventDefault();

    activePointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);

    updatePosition(event);
  }

  function handlePointerMove(event) {
    if (activePointer.current !== event.pointerId) return;

    updatePosition(event);
  }

  function handlePointerUp(event) {
    if (activePointer.current !== event.pointerId) return;

    activePointer.current = null;

    setKnob({ x: 0, y: 0 });

    onMove?.({ x: 0, z: 0 });
  }

  return (
    <div
      ref={base}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        position: "absolute",
        left: "20px",
        bottom: "20px",
        width: "130px",
        height: "130px",
        borderRadius: "50%",
        background: "rgba(10, 35, 40, 0.65)",
        border: "2px solid rgba(131, 245, 181, 0.55)",
        boxShadow: "0 0 25px rgba(60, 255, 170, 0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 20,
        touchAction: "none",
        userSelect: "none"
      }}
    >
      <div
        style={{
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          background: "linear-gradient(145deg, #83ffc1, #15976c)",
          border: "2px solid #b5ffdb",
          boxShadow: "0 0 20px rgba(80, 255, 170, 0.5)",
          transform: `translate(${knob.x}px, ${knob.y}px)`,
          pointerEvents: "none"
        }}
      />
    </div>
  );
}
