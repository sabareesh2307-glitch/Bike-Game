import "../styles/bike.css";

export default function Bike({ x }) {
  return <div className="bike" style={{ left: x }} />;
}
