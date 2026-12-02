import {CircleX} from "lucide-react";
import { motion } from 'motion/react'

export default function Tasks({taskInfo,onClick}) {


    return (

            <motion.div className="flex
            justify-between border border-gray-200
            bg-purple-200 hover:bg-purple-400
             rounded-2xl hover:cursor-pointer
            hover:translate-x-1 transition-all duration-200
            p-5"
            key={taskInfo.id}
                        initial={{opacity: 0, y: -10}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: 20}}
                        transition={{duration: 0.5}}
            >
                <div>{taskInfo.nameTask}</div>
                <div>
                    <button onClick={onClick}><CircleX className="hover:text-red-500 cursor-pointer"/></button>
                </div>
            </motion.div>


    )
}

