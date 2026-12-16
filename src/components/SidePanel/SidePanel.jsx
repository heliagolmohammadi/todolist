import ProgressCard from "../ProgressCard/ProgressCard.jsx";
import Sparkles from "./Sparkles";
import "./SidePanel.css";

export default function SidePanel({ completed = 1, total = 4 }) {
  return (
    <aside className="side-panel">
      <p className="side-panel__eyebrow">Daily planner</p>
      <h2 className="side-panel__title">My to-do list</h2>
      <p className="side-panel__subtitle">
        Keep track of what needs to get done today.
      </p>

      <Sparkles />

      <ProgressCard completed={completed} total={total} />
    </aside>
  );
}