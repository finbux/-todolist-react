import { CircleX } from "lucide-react"
import { motion } from 'motion/react'
import { Link } from 'react-router'
import {useState} from "react"
import type { Task } from '../types'

type TasksProps = {
    taskInfo: Task
    onClick: (id:string) => void
    onToggle: (id:string) => void
}
export default function Tasks({ taskInfo, onClick, onToggle } : TasksProps) {
    const [showConfirm, setShowConfirm] = useState(false)
    return (
        <>
        <motion.div
            className="flex bg-base-200  rounded-2xl p-5 shadow shadow-zinc-700  transition-all duration-200
       hover:translate-x-1
      "
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}>



            <Link to={`/taches/${taskInfo.id}`} className={`flex-1 font-bold ${taskInfo.done ? 'line-through text-gray-400' : ''}`}>
                {taskInfo.titleTask}
            </Link>

            <input
                type="checkbox"
                className="checkbox checkbox-primary"
                checked={Boolean(taskInfo.done)}
                onChange={() => onToggle(taskInfo.id)}
            />
            <button onClick={() => setShowConfirm(true)}>
                <CircleX className="text-gray-400 hover:text-red-500 cursor-pointer" />
            </button>
        </motion.div>
            {showConfirm && (
                <div className="modal modal-open">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg">Supprimer cette tache?</h3>
                        <p className="py-4">Cette tache sera supprimée définitivement</p>
                        <div className="modal-action">
                            <form method="dialog">
                                {/* if there is a button in form, it will close the modal */}
                                <button className="btn btn-error" onClick={() => {onClick(taskInfo.id); setShowConfirm(false)}}>Valider</button>
                                <button className="btn" onClick={() => setShowConfirm(false)}>Annuler</button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}