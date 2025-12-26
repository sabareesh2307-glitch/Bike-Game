export default function Obstacle({ x, y }) {
  return <div className="obstacle" style={{ left: x, top: y }} />;
}
