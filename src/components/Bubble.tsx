import { motion } from "motion/react";

interface BubbleProps {
    winState: boolean
}

const Bubble = ({ winState }: BubbleProps) => {

    if (winState) {
        return (
            <div className="absolute left-[50%] top-[50%] transform -translate-x-[50%] -translate-y-[50%]">
                <motion.div
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: [1, 1.5, 0], opacity: [1, 0.8, 0] }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-5 h-5 bg-red-400 rounded-full"
                />
            </div>
        )
    }
    return (
        <div className="absolute left-[50%] top-[50%] transform -translate-x-[50%] -translate-y-[50%]">
            <div className="w-5 h-5 bg-red-400 rounded-full">

            </div>
        </div>
    )
}

export default Bubble;