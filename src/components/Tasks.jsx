import { CircleX } from "lucide-react"
import { motion } from 'motion/react'
import { Link } from 'react-router'

export default function Tasks({ taskInfo, onClick, onToggle }) {

    return (
        <motion.div
            className="flex bg-purple-100  rounded-2xl p-5 shadow shadow-zinc-700  transition-all duration-200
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
            <button onClick={onClick}>
                <CircleX className="text-gray-400 hover:text-red-500 cursor-pointer" />
            </button>

        </motion.div>
    )
}