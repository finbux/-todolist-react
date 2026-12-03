import { useState, useEffect } from 'react'
import {Routes, Route, Link, useNavigate} from 'react-router'
import TaskDetail from './pages/TaskDetail.jsx'
import TaskForm from './components/TaskForm.jsx'
import Stats from './pages/Stats.jsx'
import Home from './pages/Home.jsx'

function App() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks")
        return saved ? JSON.parse(saved) : []
    })

    const navigate = useNavigate()

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    function toggleTodo(id) {
        setTasks(
            tasks.map(todo =>
            todo.id === id ? { ...todo, done: !todo.done } : todo
        ));
    }

    const handleAddTask = (task) => {

        //const newTasks = [...tasks]
        //newTasks.push(addTask)
        setTasks([...tasks, task])
        navigate('/')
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
                <Link to="/" className="hover:underline">Mes taches</Link>
                <Link to="/Stats" className="hover:underline">Statistiques</Link>

            </nav>

            <Routes>
                <Route path="/" element={<Home tasks={tasks} onRemoveTask={handleRemoveTask} onCleanerTask={vider} onToggle={toggleTodo} />} />
                <Route path="/stats" element={<Stats tasks={tasks} />}/>
                <Route path="/ajouter" element={<TaskForm handleAdd={handleAddTask}/> }/>
                <Route path="/taches/:id" element={<TaskDetail tasks={tasks}/> } />
                <Route path="*" element={<p className="text-center mt-10">Page introuvable</p>} />

            </Routes>
        </>
    )
}

export default App