import TodoItem from "../TodoItem/Todoitem";
import "./TaskSection.css";

function TaskSection({ title, todos, onToggle, onDelete }) {
  return (
    <section className="task-section">
      <div className="section-head">
        <h3>{title}</h3>
        <span className="count">{todos.length}</span>
        <div className="line" />
      </div>

      <div className="task-list">
        {todos.length === 0 ? (
          <p className="empty">Nothing here yet.</p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default TaskSection;