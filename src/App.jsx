import React, { useState } from "react";
import {
  Play,
  Coins,
  Trophy,
  ShoppingBag,
  Settings,
  Compass,
  Star,
  Lock,
  Volume2
} from "lucide-react";

export default function App() {
  const [screen, setScreen] = useState("menu");
  const [coins] = useState(250);
  const [level] = useState(1);

  return (
    <main className="game">

      <div className="background-glow" />

      <header className="top-bar">
        <div className="game-logo">
          <span className="logo-icon">★</span>
          <div>
            <h2>SUPER</h2>
            <span>ADVENTURE</span>
          </div>
        </div>

        <div className="player-stats">
          <div className="stat">
            <Coins size={18} />
            <span>{coins}</span>
          </div>

          <div className="stat">
            <Star size={18} />
            <span>LVL {level}</span>
          </div>
        </div>
      </header>

      {screen === "menu" && (
        <section className="main-screen">

          <div className="hero-content">
            <div className="season-label">
              <span className="online-dot" />
              NEW ADVENTURE
            </div>

            <h1>
              THE WORLD
              <br />
              <span>IS YOURS</span>
            </h1>

            <p>
              Исследуй удивительные миры,
              собирай сокровища и стань
              настоящей легендой приключений.
            </p>

            <button
              className="play-button"
              onClick={() => setScreen("world")}
            >
              <Play size={22} fill="currentColor" />
              НАЧАТЬ ПРИКЛЮЧЕНИЕ
            </button>

            <div className="hero-features">
              <div>
                <Compass size={19} />
                <span>ИССЛЕДОВАНИЕ</span>
              </div>

              <div>
                <Trophy size={19} />
                <span>НАГРАДЫ</span>
              </div>

              <div>
                <Star size={19} />
                <span>СЕКРЕТЫ</span>
              </div>
            </div>
          </div>

          <div className="world-preview">
            <div className="preview-orbit orbit-one" />
            <div className="preview-orbit orbit-two" />

            <div className="preview-core">
              <span>ADVENTURE</span>
              <strong>01</strong>
              <small>WORLD</small>
            </div>

            <div className="floating-star star-one">✦</div>
            <div className="floating-star star-two">✧</div>
            <div className="floating-star star-three">✦</div>

            <div className="world-caption">
              <span>01 / 05</span>
              <strong>THE GREEN KINGDOM</strong>
            </div>
          </div>

        </section>
      )}

      {screen === "world" && (
        <section className="world-screen">
          <div className="world-message">
            <div className="season-label">WORLD 01</div>

            <h1>GREEN KINGDOM</h1>

            <p>
              Твоё первое приключение начинается здесь.
              Скоро ты сможешь исследовать этот мир,
              собирать монеты и сражаться с врагами.
            </p>

            <div className="coming-soon">
              ИГРОВОЙ МИР ГОТОВИТСЯ
            </div>

            <button
              className="back-button"
              onClick={() => setScreen("menu")}
            >
              НАЗАД В МЕНЮ
            </button>
          </div>
        </section>
      )}

      <nav className="bottom-nav">
        <button onClick={() => setScreen("menu")}>
          <Play size={21} />
          <span>ИГРА</span>
        </button>

        <button onClick={() => alert("Магазин скоро появится")}>
          <ShoppingBag size={21} />
          <span>МАГАЗИН</span>
        </button>

        <button onClick={() => alert("Награды скоро появятся")}>
          <Trophy size={21} />
          <span>НАГРАДЫ</span>
        </button>

        <button onClick={() => alert("Настройки скоро появятся")}>
          <Settings size={21} />
          <span>НАСТРОЙКИ</span>
        </button>
      </nav>

      <div className="sound-indicator">
        <Volume2 size={16} />
        <span>ADVENTURE MODE</span>
      </div>

    </main>
  );
}
