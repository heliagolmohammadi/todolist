import { useState } from "react";

import Header from "./components/Header/Header";
import AgendaHeader from "./components/AgendaHeader/AgendaHeader";
import TaskSection from "./components/TaskSection/TaskSection";
import SidePanel from "./components/SidePanel/SidePanel";

import "./App.css";

const initialTodos = [
  { id: 1, title: "Review wireframes", time: "10:00 AM", tag: "Design", done: false },
  { id: 2, title: "Team sync", time: "1:00 PM", tag: "Work", done: false },
  { id: 3, title: "Morning walk", time: "8:00 AM", tag: "Personal", done: true },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);

  const toggle = (id) =>
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );

  const remove = (id) =>
    setTodos(todos.filter((t) => t.id !== id));

  const add = () => {
    const title = window.prompt("Task title");

    if (!title?.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: title.trim(),
        time: "Anytime",
        tag: "Work",
        done: false,
      },
    ]);
  };

  return (
    <div className="card">
      <Header />

      <div className="card-body">

        <SidePanel
          completed={todos.filter((t) => t.done).length}
          total={todos.length}
        />

        <main className="agenda">
          <AgendaHeader onAddClick={add} />

          <TaskSection
            title="To do"
            todos={todos.filter((t) => !t.done)}
            onToggle={toggle}
            onDelete={remove}
          />

          <TaskSection
            title="Completed"
            todos={todos.filter((t) => t.done)}
            onToggle={toggle}
            onDelete={remove}
          />
        </main>

      </div>
    </div>
  );
}

export default App;