import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} aria-label="Add a new task">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="Task description"
        className="task-input"
        maxLength={200}
      />
      <button type="submit" className="add-btn" aria-label="Add task">
        Add
      </button>
    </form>
  );
}
