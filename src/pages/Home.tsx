import Tasks from "../components/Tasks.js"
import { AnimatePresence } from "motion/react"
import { Link } from "react-router"
import { Plus, Trash2 } from "lucide-react"
import type { Task } from '../types'
import {useState} from "react";

type HomeProps = {
    tasks: Task[]
    onRemoveTask: (id: string) => void
    onCleanerTask:()=>void
    onToggle: (id: string) => void
}

export default function Home({ tasks, onRemoveTask, onCleanerTask, onToggle} :HomeProps) {
    const [filter, setFilter] = useState("")
    const [showConfirm, setShowConfirm] = useState(false)

    const filteredTasks = tasks.filter((task) => {
        if(filter === "ok") return task.done
        if(filter === "notok") return !task.done
        return true
    })

    const taskDone = tasks.filter((task) => task.done).length
    const taskDo = tasks.length - taskDone

    let emptyMessage = "Aucune tâche pour l'instant."

    if (tasks.length > 0) {
        if (filter === 'notok') {
            emptyMessage = "Toutes les tâches sont terminées !"
        } else {
            emptyMessage = "Aucune tâche terminée."
        }
    }
    return (
        <div className="flex justify-center mt-5 px-3">
            <div className="w-full max-w-md rounded-2xl p-6 bg-linear-to-r from-violet-500 to-purple-500 overflow-guard border-b-4 border-purple-800 shadow-base-200">
                <h1 className="text-4xl font-bold text-white mb-4">Mes tâches</h1>

                <div className="flex gap-3">
                    <Link to="/ajouter" className="btn btn-primary">
                        <Plus size={18} /> Nouvelle tâche
                    </Link>

                    {tasks.length !== 0 && (
                        <button onClick={() => setShowConfirm(true)} className="btn btn-outline">
                            <Trash2 size={18} /> Vider
                        </button>
                    )}
                    {showConfirm && (
                        <div className="modal modal-open">
                            <div className="modal-box">
                                <h3 className="font-bold text-lg">Vider la liste ?</h3>
                                <p className="py-4">Toutes les tâches seront supprimées définitivement.</p>
                                <div className="modal-action">
                                    <button className="btn" onClick={() => setShowConfirm(false)}>Annuler</button>
                                    <button
                                        className="btn btn-error"
                                        onClick={() => { onCleanerTask(); setShowConfirm(false) }}
                                    >
                                        Vider
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="join flex-1 mt-3">
                    <button onClick={() => setFilter("")} className="btn btn-success ">Toutes({tasks.length})</button>
                    <button onClick={() => setFilter("ok")} className="btn btn-success ">Finis({taskDone})</button>
                    <button onClick={() => setFilter("notok")} className="btn btn-secondary ">A faire({taskDo})</button>
                </div>

                <div className="flex flex-col gap-3 mt-5 ">
                    <AnimatePresence>
                        {filteredTasks.length === 0 ? (
                                <p className="text-white">{emptyMessage}</p>
                            ) :
                        (
                            filteredTasks.map((task) => (
                                <Tasks
                                    taskInfo={task}
                                    onClick={() => onRemoveTask(task.id)}
                                    onToggle={onToggle}
                                    key={task.id}
                                />
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}