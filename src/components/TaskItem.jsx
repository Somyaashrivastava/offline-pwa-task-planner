import React from "react";

const TaskItem = React.memo(function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.done ? "done" : ""}`} role="listitem">
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.text}" as ${task.done ? "incomplete" : "complete"}`}
          className="task-checkbox"
        />
        <span className="task-text">{task.text}</span>
      </label>
      <span className={`sync-badge ${task.synced ? "synced" : "offline"}`} aria-label={task.synced ? "Synced" : "Pending sync"}>
        {task.synced ? "✓" : "⏳"}
      </span>
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.text}`}
      >
        ✕
      </button>
    </li>
  );
});

export default TaskItem;
