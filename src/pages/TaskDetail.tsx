import { Link, useParams } from "react-router"
import { ArrowLeft } from "lucide-react"
import type { Task } from "../types"

export default function TaskDetail({ tasks }: { tasks: Task[] } ) {
    const { id } = useParams()
    const task = tasks.find(t => t.id === id)

    if (!task) {
        return (
            <div className="flex justify-center mt-10 px-3 text-center">
                <div>
                    <p>Tâche introuvable.</p>
                    <Link to="/" className="underline">Retour à l'accueil</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="flex justify-center mt-5 px-3">
            <div className="w-full max-w-md rounded-2xl p-6 bg-gradient-to-r from-violet-500 to-purple-500">
                <Link to="/" className="inline-flex items-center gap-1 text-white text-sm mb-4 hover:underline">
                    <ArrowLeft size={16} /> Retour
                </Link>

                <h1 className="text-2xl font-bold text-white">{task.titleTask}</h1>

                {task.auteur && (
                    <span className="badge badge-neutral mt-2">Par {task.auteur}</span>
                )}

                {task.description && (
                    <p className="mt-4 text-white">{task.description}</p>
                )}
            </div>
        </div>
    )
}