import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";
import "./App.css";

export default function App() {
  const { tasks, loading, addTask, toggleTask, removeTask } = useTasks();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline  = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online",  goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online",  goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Planner</h1>
        <span className={`status-badge ${isOnline ? "online" : "offline"}`} role="status" aria-live="polite">
          {isOnline ? "Online" : "Offline — changes saved locally"}
        </span>
      </header>
      <main className="app-main">
        <TaskForm onAdd={addTask} />
        {loading
          ? <p className="loading" role="status">Loading tasks...</p>
          : <TaskList tasks={tasks} onToggle={toggleTask} onDelete={removeTask} />
        }
      </main>
    </div>
  );
}
