import Tasks from "../components/Tasks.jsx"
import { AnimatePresence } from "motion/react"
import { Link } from "react-router"
import { Plus, Trash2 } from "lucide-react"

export default function Home({ tasks, onRemoveTask, onCleanerTask, onToggle}) {
    return (
        <div className="flex justify-center mt-5 px-3">
            <div className="w-full max-w-md rounded-2xl p-6 bg-gradient-to-r from-violet-500 to-purple-500">
                <h1 className="text-2xl font-bold text-white mb-4">Mes tâches</h1>

                <div className="flex gap-3">
                    <Link to="/ajouter" className="btn btn-primary">
                        <Plus size={18} /> Nouvelle tâche
                    </Link>
                    {tasks.length !== 0 && (
                        <button onClick={onCleanerTask} className="btn btn-outline">
                            <Trash2 size={18} /> Vider
                        </button>
                    )}
                </div>

                <div className="flex flex-col gap-3 mt-5 ">
                    <AnimatePresence>
                        {tasks.length === 0 ? (
                            <p className="text-white">Aucune tache en cours !</p>
                        ) : (
                            tasks.map((task) => (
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