import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import type { Task } from '../types'

type TaskFormProps = {
    handleAdd: (task: Task) => void
}

export default function TaskForm({ handleAdd } : TaskFormProps ) {
    const handleSubmit =  (formData:FormData) => {
        const titleTask = String(formData.get('task') ?? '')
        const auteur = String(formData.get('auteur') ?? '')
        const description = String(formData.get('description') ?? '')

        if (titleTask.trim() === '') return

        const id = crypto.randomUUID()
        const task: Task = { id, titleTask, auteur, description, done: false }
        handleAdd(task)
    }

    return (
        <div className="flex justify-center mt-5 px-3">
            <div className="w-full max-w-md rounded-2xl p-6 bg-gradient-to-r from-violet-500 to-purple-500">
                <Link to="/" className="inline-flex items-center gap-1 text-white text-sm mb-4 hover:underline">
                    <ArrowLeft size={16} /> Retour
                </Link>

                <h1 className="text-2xl font-bold text-white mb-4">Ajouter une tâche</h1>

                <form action={handleSubmit} className="flex flex-col gap-3">
                    <div>
                        <label htmlFor="title_task" className="block text-white mb-1">Titre</label>
                        <input
                            id="title_task"
                            type="text"
                            name="task"
                            required
                            placeholder="Ajouter une tache"
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div>
                        <label htmlFor="auteur" className="block text-white mb-1">Auteur</label>
                        <select id="auteur" name="auteur" className="select select-bordered w-full">
                            <option value="jeremy">Jérémy</option>
                            <option value="pauline">Pauline</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-white mb-1">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows={4}
                            className="textarea textarea-bordered w-full"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary mt-2">
                        Ajouter
                    </button>
                </form>
            </div>
        </div>
    )
}