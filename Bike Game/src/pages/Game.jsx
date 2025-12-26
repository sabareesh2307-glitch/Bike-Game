import { useEffect, useState } from "react";
import Bike from "../components/BIke";
import Road from "../components/Road";
import Obstacle from "../components/Obstacle";
import Score from "../components/Score";
import GameOver from "../components/GameOver";
import "../styles/game.css";

export default function Game() {
  const [bikeX, setBikeX] = useState(130);
  const [obstacleY, setObstacleY] = useState(-100);
  const [obstacleX, setObstacleX] = useState(randomX());
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  function randomX() {
    return Math.floor(Math.random() * 260);
  }

  // Keyboard control
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft" && bikeX > 0) setBikeX(bikeX - 20);
      if (e.key === "ArrowRight" && bikeX < 260) setBikeX(bikeX + 20);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [bikeX]);

  // Game loop
  useEffect(() => {
    if (gameOver) return;

    const loop = setInterval(() => {
      setObstacleY((y) => y + 10);
      setScore((s) => s + 1);

      if (obstacleY > 500) {
        setObstacleY(-100);
        setObstacleX(randomX());
      }

      // Collision detection
      if (
        obstacleY > 380 &&
        obstacleY < 450 &&
        obstacleX + 40 > bikeX &&
        obstacleX < bikeX + 40
      ) {
        setGameOver(true);
      }
    }, 50);

    return () => clearInterval(loop);
  }, [obstacleY, obstacleX, bikeX, gameOver]);

  const restartGame = () => {
    setBikeX(130);
    setObstacleY(-100);
    setObstacleX(randomX());
    setScore(0);
    setGameOver(false);
  };

  return (
    <div className="game-container">
      <h2>🏍️ Bike Racing Game</h2>
      <Score score={score} />

      <Road>
        <Bike x={bikeX} />
        <Obstacle x={obstacleX} y={obstacleY} />
      </Road>

      {gameOver && <GameOver restart={restartGame} />}
    </div>
  );
}
