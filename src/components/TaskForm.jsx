import {useState} from "react";
import {CirclePlus} from "lucide-react";

export default function TaskForm ({handleAdd}) {

    const [newTask, setNewTask] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newTask.trim() === '') return
        // On creer les champs
        const id = new Date().getTime();
        const nameTask = newTask;

        //On ajoute l'object à la fonction add
        const addTask = {id,nameTask}
        handleAdd(addTask)
        setNewTask('')
    }

    return(

    <form onSubmit={handleSubmit}>
        <div className="flex content-center gap-2">
            <input className="
            w-full rounded-lg border border-gray-300 px-4 py-2.5
             text-white
             focus:outline-none  placeholder-white focus:border-2
             transition-shadow"
            type="text" required placeholder="Ajouter une tache" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <button className="hover:cursor-pointer"><CirclePlus className="text-white"/></button>
        </div>

    </form>
    )
}