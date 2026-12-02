import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router'
import TaskForm from './components/TaskForm.jsx'
import Tasks from './components/Tasks.jsx'
import Stats from './pages/Stats.jsx'
import { AnimatePresence } from 'motion/react'
import {Trash} from "lucide-react";

function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks")
        return saved ? JSON.parse(saved) : []
    })

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const handleAddTask = (addTask) => {
        const newTasks = [...tasks]
        newTasks.push(addTask)
        setTasks(newTasks)
    }

    const handleRemoveTask = (id) => {
        const TasksCopy = [...tasks]
        const TaskUpdate = TasksCopy.filter((task) => task.id !== id)
        setTasks(TaskUpdate)
    }

    const vider = () => {
        setTasks([])
    }

    return (
        <>
            <nav className="flex justify-center gap-6 mt-5 font-medium">
                <Link to="/" className="hover:underline">Accueil</Link>
                <Link to="/Stats" className="hover:underline">Statistiques</Link>
            </nav>

            <Routes>
                <Route
                    path="/"
                    element={
                        <div className="flex rounded-2xl p-3 container mx-auto bg-gradient-to-r from-violet-500 to-purple-500 mt-5">
                            <div className="flex flex-col items-center mx-auto">
                                <TaskForm handleAdd={handleAddTask} />
                                {tasks.length !== 0 &&
                                    <button
                                        onClick={vider}
                                        className="
                                        bg-violet-500 border border-violet-900
                                          rounded-sm py-1 px-3 my-3
                                          text-white
                                          hover:bg-red-500 hover:cursor-pointer hover:border-white"
                                    >
                                        <Trash size={32}/>
                                        Vider
                                    </button>
                                }
                                <div className="w-96 mx-auto flex flex-col gap-3 mt-5 text-center">
                                    <AnimatePresence>
                                        {tasks.length === 0 ? (
                                            <p className="text-white"> Toutes les taches ont été faites !</p>
                                        ) : (
                                            tasks.map((task) => (
                                                <Tasks
                                                    taskInfo={task}
                                                    onClick={() => handleRemoveTask(task.id)}
                                                    key={task.id}
                                                />
                                            ))
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    }
                />
                <Route path="/stats" element={<Stats tasks={tasks} />} />
            </Routes>
        </>
    )
}

export default App