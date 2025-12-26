export default function GameOver({ restart }) {
  return (
    <div className="gameover">
      <h2>Game Over</h2>
      <button onClick={restart}>Restart</button>
    </div>
  );
}



