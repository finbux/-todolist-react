import {Task} from "../types";



export default function Stats({ tasks } :{tasks:Task[]}) {
    return (
        <div className="text-center mt-10">
            <h1 className="text-2xl font-bold text-violet-700">Statistiques</h1>
            <p className="mt-3">{tasks.length} tâche(s) en cours</p>
        </div>
    )
}