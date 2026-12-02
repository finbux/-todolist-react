import {useState,useEffect} from 'react'
import TaskForm from './components/TaskForm.jsx'
import Tasks from './components/Tasks.jsx'
import { AnimatePresence } from 'motion/react'



function App() {

const [tasks, setTasks] = useState(() => {
        //si saved recupere des données on les affiches sinon tableau vide
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    })

useEffect(() => {
    //Enregistre en local tasks dès qu'il est modifie
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

const handleAddTask = (addTask) => {
        //copie du tableau
        const newTasks = [...tasks]
        //On ajoute à la copie la nouvelle tache
        newTasks.push(addTask)
        //On modifie enfin le state
        setTasks(newTasks)
        //On vide le champ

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
    <div className="flex rounded-2xl p-3 container mx-auto bg-gradient-to-r from-violet-500 to-purple-500 mt-5">
        <div className="flex flex-col items-center mx-auto">
            <TaskForm handleAdd={handleAddTask}  />
            <button onClick={vider} className="bg-violet-500 border border-violet-900
             rounded-sm py-1 px-3 my-3
             hover:border-white hover:text-white hover:cursor-pointer">Vider </button>
            <div className=" w-96 mx-auto flex flex-col gap-3 mt-5 text-center">
                <AnimatePresence>

                {tasks.length === 0 ?
                    (<p className="text-white"> Toutes les taches ont été faites !</p>)
                    :(
                        tasks.map((task) => (
                            <Tasks taskInfo={task} onClick={()=>handleRemoveTask(task.id)} key={task.id}/>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>

    </div>
  </>
  )
}

export default App
