import { motion } from "motion/react";
import { Button } from "./Button";

interface Props {
  handleNewLevel: () => void;
  handleReplay: () => void;
}

export default function GameActionButtonsSection({
  handleNewLevel,
  handleReplay,
}: Props) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 80,
      }}
      animate={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.45,
          delay: 1.5,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      exit={{
        opacity: 0,
        y: 80,
        transition: {
          duration: 0.2,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="absolute bottom-10 z-20 flex w-[min(90%,420px)] flex-col items-center p-6"
    >
      <div className="flex w-full flex-col gap-3">
        <Button
          variant="primary"
          onClick={handleNewLevel}
          className="h-14 w-full text-xl font-bold"
        >
          New Level
        </Button>

        <Button
          variant="secondary"
          onClick={handleReplay}
          className="h-11 w-full text-xl font-bold"
        >
          Replay
        </Button>
      </div>
    </motion.section>
  );
}
