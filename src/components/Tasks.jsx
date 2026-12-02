import { CircleX } from "lucide-react"
import { motion } from 'motion/react'
import { Link } from 'react-router'

export default function Tasks({ taskInfo, onClick }) {
    return (
        <motion.div
            className="flex justify-between items-center
      bg-white hover:bg-purple-50
      rounded-2xl hover:translate-x-1 transition-all duration-200
      p-5 shadow-sm"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
        >
            <Link to={`/taches/${taskInfo.id}`} className="flex-1 text-gray-800 font-medium">
                {taskInfo.titleTask}
            </Link>
            <div>
                <button onClick={onClick}>
                    <CircleX className="text-gray-400 hover:text-red-500 cursor-pointer" />
                </button>
            </div>
        </motion.div>
    )
}