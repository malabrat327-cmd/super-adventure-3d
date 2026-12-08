import React, { useState } from "react";
import {
  Coins,
  Play,
  ShoppingBag,
  Gift,
  Settings,
  ArrowLeft,
  Sparkles
} from "lucide-react";

import GameScene from "./GameScene.jsx";
import "./style.css";

export default function App() {
  const [screen, setScreen] = useState("menu");
  const [coins, setCoins] = useState(250);
  const [level, setLevel] = useState(1);

  return (
    <main className="app">
      <header className="top-bar">
        <div className="game-logo">
          <Sparkles size={22} />
          <span>SUPER ADVENTURE</span>
        </div>

        <div className="coin-counter">
          <Coins size={19} />
          <span>{coins.toLocaleString()}</span>
        </div>
      </header>

      {screen === "menu" && (
        <section className="main-menu">
          <div className="menu-content">
            <div className="hero-orb">
              <div className="orb-core">
                <Sparkles size={52} />
              </div>
            </div>

            <p className="game-subtitle">
              THE WORLD OF LEGENDS
            </p>

            <h1>
              SUPER
              <span>ADVENTURE</span>
            </h1>

            <p className="menu-description">
              Открой удивительный мир приключений,
              сокровищ и древних тайн.
            </p>

            <button
              className="primary-button"
              onClick={() => setScreen("world")}
            >
              <Play size={21} fill="currentColor" />
              НАЧАТЬ ПРИКЛЮЧЕНИЕ
            </button>

            <div className="menu-level">
              <span>ТВОЙ УРОВЕНЬ</span>
              <strong>{level}</strong>
            </div>
          </div>
        </section>
      )}

      {screen === "world" && (
        <section className="world-screen">
          <div className="world-heading">
            <button
              className="back-button"
              onClick={() => setScreen("menu")}
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <span>ПЕРВЫЙ МИР</span>
              <h2>GREEN KINGDOM</h2>
            </div>
          </div>

          <div className="game-scene">
            <GameScene />
          </div>

          <div className="world-info">
            <div>
              <span>МИР</span>
              <strong>01 / 05</strong>
            </div>

            <div>
              <span>УРОВЕНЬ</span>
              <strong>{level}</strong>
            </div>

            <div>
              <span>СОБРАНО</span>
              <strong>0 / 100</strong>
            </div>
          </div>

          <button
            className="primary-button world-button"
            onClick={() => {
              setCoins((value) => value + 10);
              setLevel((value) => value + 1);
            }}
          >
            <Sparkles size={19} />
            ПОЛУЧИТЬ БОНУС
          </button>
        </section>
      )}

      {screen === "shop" && (
        <section className="placeholder-screen">
          <ShoppingBag size={48} />
          <h2>МАГАЗИН</h2>
          <p>Скоро здесь появятся предметы и улучшения.</p>
        </section>
      )}

      {screen === "rewards" && (
        <section className="placeholder-screen">
          <Gift size={48} />
          <h2>НАГРАДЫ</h2>
          <p>Скоро здесь появятся ежедневные награды.</p>
        </section>
      )}

      {screen === "settings" && (
        <section className="placeholder-screen">
          <Settings size={48} />
          <h2>НАСТРОЙКИ</h2>
          <p>Настройки игры появятся здесь.</p>
        </section>
      )}

      <nav className="bottom-navigation">
        <button
          className={screen === "menu" || screen === "world" ? "active" : ""}
          onClick={() => setScreen("menu")}
        >
          <Play size={20} />
          <span>ИГРА</span>
        </button>

        <button
          className={screen === "shop" ? "active" : ""}
          onClick={() => setScreen("shop")}
        >
          <ShoppingBag size={20} />
          <span>МАГАЗИН</span>
        </button>

        <button
          className={screen === "rewards" ? "active" : ""}
          onClick={() => setScreen("rewards")}
        >
          <Gift size={20} />
          <span>НАГРАДЫ</span>
        </button>

        <button
          className={screen === "settings" ? "active" : ""}
          onClick={() => setScreen("settings")}
        >
          <Settings size={20} />
          <span>НАСТРОЙКИ</span>
        </button>
      </nav>
    </main>
  );
}
