import { Plus } from "lucide-react";
import "./AgendaHeader.css";

function AgendaHeader({ onAddClick }) {
  return (
    <div className="agenda-header">
      <h2 className="agenda-title">Today’s agenda</h2>
      <button className="add-btn" onClick={onAddClick}>
        <Plus size={14} strokeWidth={2} />
        Add task
      </button>
    </div>
  );
}

export default AgendaHeader;