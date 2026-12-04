import {useState,useEffect} from "react";

import {loadTasks, saveTask} from "../api/tasks"
import {Task} from "../types";

export default function useTasks() {
    const [tasks, setTasks] = useState(loadTasks);

    //À chaque fois que tasks change, on enregistre la liste dans le localStorage. Le tableau [tasks] à la fin dit à React ne relance
    // le code que si tasks à changé
    useEffect(() => {
        saveTask(tasks);
    }, [tasks]);

    const addTask = (task:Task) => setTasks((prevTasks) => [...prevTasks, task]);

    const removeTask = (id:string) => setTasks((prevTasks) => prevTasks.filter(task => task.id !== id));

    const toggleTask = (id:string) =>
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task
            )
        )
    const clearTasks = () => setTasks([])

    return { tasks, addTask, removeTask, toggleTask, clearTasks }

}