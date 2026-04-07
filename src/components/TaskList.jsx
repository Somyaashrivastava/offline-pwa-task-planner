import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty-msg" role="status">No tasks yet. Add one above!</p>;
  }

  const pending   = tasks.filter((t) => !t.done);
  const completed = tasks.filter((t) =>  t.done);

  return (
    <div>
      {pending.length > 0 && (
        <section aria-label="Pending tasks">
          <h2 className="section-label">Pending ({pending.length})</h2>
          <ul className="task-list" role="list">
            {pending.map((t) => <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />)}
          </ul>
        </section>
      )}
      {completed.length > 0 && (
        <section aria-label="Completed tasks">
          <h2 className="section-label">Completed ({completed.length})</h2>
          <ul className="task-list" role="list">
            {completed.map((t) => <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />)}
          </ul>
        </section>
      )}
    </div>
  );
}
