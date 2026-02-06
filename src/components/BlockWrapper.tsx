import { motion } from "motion/react";


const random = (min: number, max: number) =>
    Math.random() * (max - min) + min

const BlockWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
                duration: 0.45,
                delay: random(0.05, 0.5),
                ease: "backOut"
            }}
        >
            {children}
        </motion.div>
    );
}

export default BlockWrapper;
