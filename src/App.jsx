import React, { useEffect, useState } from "react";

import {
  Coins,
  Play,
  ShoppingBag,
  Gift,
  Settings,
  ArrowLeft,
  Sparkles,
  Zap
} from "lucide-react";

import GameScene from "./GameScene.jsx";
import Joystick from "./Joystick.jsx";
import "./style.css";

// =================================
// СОХРАНЕНИЕ ИГРОВОГО ПРОГРЕССА
// =================================

const SAVE_KEY = "super-adventure-save-v1";

function loadSave() {
  const defaultSave = {
    coins: 250,
    level: 1,
    collectedCoins: 0
  };

  try {
    const saved = localStorage.getItem(SAVE_KEY);

    if (!saved) return defaultSave;

    const data = JSON.parse(saved);

    return {
      coins: Number.isFinite(data.coins)
        ? data.coins
        : defaultSave.coins,

      level: Number.isFinite(data.level)
        ? data.level
        : defaultSave.level,

      collectedCoins: Number.isFinite(data.collectedCoins)
        ? data.collectedCoins
        : defaultSave.collectedCoins
    };
  } catch {
    return defaultSave;
  }
}

export default function App() {

  // =================================
  // СОСТОЯНИЕ ИГРЫ
  // =================================

  const [savedData] = useState(loadSave);

  const [screen, setScreen] = useState("menu");

  const [coins, setCoins] = useState(savedData.coins);
  const [level, setLevel] = useState(savedData.level);

  const [collectedCoins, setCollectedCoins] = useState(
    savedData.collectedCoins
  );

  const [move, setMove] = useState({
    x: 0,
    z: 0,
    jump: false
  });

  // =================================
  // АВТОМАТИЧЕСКОЕ СОХРАНЕНИЕ
  // =================================

  useEffect(() => {
    try {
      localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
          coins,
          level,
          collectedCoins
        })
      );
    } catch (error) {
      console.error("Ошибка сохранения прогресса:", error);
    }
  }, [coins, level, collectedCoins]);

  // =================================
  // УПРАВЛЕНИЕ ПЕРСОНАЖЕМ
  // =================================

  function updateDirection(direction) {
    setMove(current => ({
      ...current,
      x: direction.x,
      z: direction.z
    }));
  }

  function jumpStart(event) {
    event.preventDefault();

    setMove(current => ({
      ...current,
      jump: true
    }));
  }

  function jumpEnd(event) {
    event.preventDefault();

    setMove(current => ({
      ...current,
      jump: false
    }));
  }

  function openWorld() {
    setMove({
      x: 0,
      z: 0,
      jump: false
    });

    setScreen("world");
  }

  // =================================
  // СБОР МОНЕТ
  // =================================

  function collectCoin() {
    setCoins(value => value + 1);
    setCollectedCoins(value => value + 1);
  }

  // =================================
  // БОНУС
  // =================================

  function receiveBonus() {
    setCoins(value => value + 10);
    setLevel(value => value + 1);
  }

  return (
    <main className="app">

      {/* ВЕРХНЯЯ ПАНЕЛЬ */}

      <header className="top-bar">

        <div className="game-logo">
          <Sparkles size={25} />
          <span>SUPER ADVENTURE</span>
        </div>

        <div className="coin-counter">
          <Coins size={21} />
          <span>
            {coins.toLocaleString("ru-RU")}
          </span>
        </div>

      </header>

      {/* ГЛАВНОЕ МЕНЮ */}

      {screen === "menu" && (
        <section className="main-menu">

          <div className="menu-content">

            <div className="hero-orb">
              <div className="orb-core">
                <Sparkles size={65} />
              </div>
            </div>

            <div className="game-subtitle">
              YOUR ADVENTURE BEGINS
            </div>

            <h1>
              SUPER
              <span>ADVENTURE</span>
            </h1>

            <p className="menu-description">
              Исследуй волшебный мир, собирай сокровища
              и открывай новые приключения!
            </p>

            <button
              className="primary-button"
              onClick={openWorld}
            >
              <Play size={22} />
              НАЧАТЬ ПРИКЛЮЧЕНИЕ
            </button>

            <div className="menu-level">
              <span>ТВОЙ УРОВЕНЬ</span>
              <strong>{level}</strong>
            </div>

          </div>

        </section>
      )}

      {/* ИГРОВОЙ МИР */}

      {screen === "world" && (
        <section className="world-screen">

          <div className="world-heading">

            <button
              className="back-button"
              onClick={() => setScreen("menu")}
            >
              <ArrowLeft size={25} />
            </button>

            <div>
              <span>WORLD 01</span>
              <h2>ИЗУМРУДНЫЙ ОСТРОВ</h2>
            </div>

          </div>

          {/* ИГРОВАЯ СЦЕНА */}

          <div className="game-scene">

            <GameScene
              move={move}
              onCoinCollect={collectCoin}
            />

            {/* ДЖОЙСТИК */}

            <Joystick onMove={updateDirection} />

            {/* КНОПКА ПРЫЖКА */}

            <button
              onPointerDown={jumpStart}
              onPointerUp={jumpEnd}
              onPointerCancel={jumpEnd}
              onContextMenu={event => event.preventDefault()}
              style={{
                position: "absolute",
                right: "22px",
                bottom: "30px",
                width: "82px",
                height: "82px",
                borderRadius: "50%",
                border: "2px solid #b5ffdb",
                background: "linear-gradient(145deg, #83ffc1, #15976c)",
                color: "#073c2c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: "2px",
                fontWeight: "900",
                fontSize: "11px",
                boxShadow: "0 0 25px #48f4ad77",
                zIndex: 25,
                touchAction: "none",
                userSelect: "none"
              }}
            >
              <Zap size={29} />
              JUMP
            </button>

          </div>

          {/* ИНФОРМАЦИЯ О МИРЕ */}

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
              <strong>{collectedCoins} / 12</strong>
            </div>

          </div>

          {/* БОНУС */}

          <button
            className="primary-button world-button"
            onClick={receiveBonus}
          >
            <Gift size={21} />
            ПОЛУЧИТЬ БОНУС +10
          </button>

        </section>
      )}

      {/* МАГАЗИН */}

      {screen === "shop" && (
        <section className="placeholder-screen">
          <ShoppingBag size={55} />
          <h2>МАГАЗИН</h2>
          <p>Скоро здесь появятся улучшения и предметы!</p>
        </section>
      )}

      {/* НАГРАДЫ */}

      {screen === "rewards" && (
        <section className="placeholder-screen">
          <Gift size={55} />
          <h2>НАГРАДЫ</h2>
          <p>Выполняй задания и получай награды!</p>
        </section>
      )}

      {/* НАСТРОЙКИ */}

      {screen === "settings" && (
        <section className="placeholder-screen">
          <Settings size={55} />
          <h2>НАСТРОЙКИ</h2>
          <p>Настройки игры появятся здесь.</p>
        </section>
      )}

      {/* НИЖНЯЯ НАВИГАЦИЯ */}

      <nav className="bottom-navigation">

        <button
          className={
            screen === "menu" || screen === "world"
              ? "active"
              : ""
          }
          onClick={() => setScreen("menu")}
        >
          <Play size={22} />
          <span>ИГРА</span>
        </button>

        <button
          className={screen === "shop" ? "active" : ""}
          onClick={() => setScreen("shop")}
        >
          <ShoppingBag size={22} />
          <span>МАГАЗИН</span>
        </button>

        <button
          className={screen === "rewards" ? "active" : ""}
          onClick={() => setScreen("rewards")}
        >
          <Gift size={22} />
          <span>НАГРАДЫ</span>
        </button>

        <button
          className={screen === "settings" ? "active" : ""}
          onClick={() => setScreen("settings")}
        >
          <Settings size={22} />
          <span>НАСТРОЙКИ</span>
        </button>

      </nav>

    </main>
  );
}
