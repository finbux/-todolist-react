import {Routes, Route, Link, useNavigate} from 'react-router'
import TaskDetail from './pages/TaskDetail.js'
import TaskForm from './components/TaskForm'
import Stats from './pages/Stats'
import Home from './pages/Home'
import useTasks from "./hooks/useTasks";
import type { Task } from './types'


function App() {

    const {tasks, addTask, removeTask, toggleTask, clearTasks} = useTasks()
    const navigate = useNavigate()

    const handleAddTask = (task:Task) => {
        addTask(task)
        navigate('/')
    }

    /*

        Pas d'argument à passer : écris la fonction sans parenthèses, onClick={handleClick}.
        Un argument à passer : enveloppe l'appel dans une flèche, onClick={() => handleClick(id)}.

     */

    return (
        <>
            <nav className="flex justify-center gap-6 mt-5 font-medium">
                <Link to="/" className="hover:underline">Mes taches</Link>
                <Link to="/Stats" className="hover:underline">Statistiques</Link>

            </nav>

            <Routes>
                <Route path="/" element={
                        <Home tasks={tasks} onRemoveTask={removeTask} onCleanerTask={clearTasks} onToggle={toggleTask} />
                }/>
                <Route path="/stats" element={<Stats tasks={tasks} />}/>
                <Route path="/ajouter" element={<TaskForm handleAdd={handleAddTask}/> }/>
                <Route path="/taches/:id" element={<TaskDetail tasks={tasks}/> } />
                <Route path="*" element={<p className="text-center mt-10">Page introuvable</p>} />

            </Routes>
        </>
    )
}

export default App