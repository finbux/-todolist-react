import { CircleX } from "lucide-react"
import { motion } from 'motion/react'
import { Link } from 'react-router'

export default function Tasks({ taskInfo, onClick }) {

    const handleDeleteClick  = (e) => {
        e.preventDefault()    // empêche le Link de naviguer
        e.stopPropagation()   // empêche le clic de "remonter" vers le Link
        onClick()
    }


    return (
        <motion.div
            className=" bg-purple-100  rounded-2xl p-5 shadow shadow-zinc-700  transition-all duration-200
       hover:translate-x-1
      "
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
        >


                    <Link to={`/taches/${taskInfo.id}`} className="flex justify-between items-center w-full">
                    <div>

                            <span className="font-bold">{taskInfo.titleTask}</span>

                    </div>


                        <div>
                            <button onClick={handleDeleteClick}>
                                <CircleX className="text-gray-400 hover:text-red-500 cursor-pointer" />
                            </button>
                        </div>
                     </Link>



        </motion.div>
    )
}