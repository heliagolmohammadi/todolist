import { Check, X } from "lucide-react";
import "./TodoItem.css";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.done ? "done" : ""}`}>
      <button
        className="checkbox"
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle task"
      >
        {todo.done && <Check size={12} strokeWidth={3} color="white" />}
      </button>

      <div className="todo-text">
        <p className="todo-title">{todo.title}</p>
        <p className="todo-time">{todo.time}</p>
      </div>

      <span className={`tag tag-${todo.tag.toLowerCase()}`}>{todo.tag}</span>

      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
      >
        <X size={12} />
      </button>
    </div>
  );
}

export default TodoItem;