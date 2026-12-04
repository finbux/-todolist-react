const KEY = 'tasks';
import type { Task } from "../types";

export function loadTasks():Task[] {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : [];
}

export function saveTask(tasks: Task[]):void {
    localStorage.setItem(KEY, JSON.stringify(tasks));
}

