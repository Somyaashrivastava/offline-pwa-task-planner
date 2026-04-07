import { useReducer, useEffect, useCallback } from "react";
import { getAllTasks, saveTask, deleteTask } from "../db/indexedDB";

function reducer(state, action) {
  switch (action.type) {
    case "LOAD":   return { ...state, tasks: action.payload, loading: false };
    case "ADD":    return { ...state, tasks: [...state.tasks, action.payload] };
    case "TOGGLE": return {
      ...state,
      tasks: state.tasks.map((t) =>
        t.id === action.payload ? { ...t, done: !t.done } : t
      ),
    };
    case "DELETE": return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };
    default:       return state;
  }
}

export function useTasks() {
  const [state, dispatch] = useReducer(reducer, { tasks: [], loading: true });

  useEffect(() => {
    getAllTasks().then((tasks) => dispatch({ type: "LOAD", payload: tasks }));
  }, []);

  const addTask = useCallback(async (text) => {
    const task = { id: crypto.randomUUID(), text, done: false, createdAt: Date.now(), synced: navigator.onLine };
    await saveTask(task);
    dispatch({ type: "ADD", payload: task });
  }, []);

  const toggleTask = useCallback(async (id) => {
    dispatch({ type: "TOGGLE", payload: id });
    const updated = state.tasks.find((t) => t.id === id);
    if (updated) await saveTask({ ...updated, done: !updated.done });
  }, [state.tasks]);

  const removeTask = useCallback(async (id) => {
    await deleteTask(id);
    dispatch({ type: "DELETE", payload: id });
  }, []);

  return { ...state, addTask, toggleTask, removeTask };
}
