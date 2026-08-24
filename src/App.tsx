import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import useBoard from "./hooks/useBoard";
import Board from "./components/Board";
import type { Level } from "./@types";
import LevelGenerator from "./utils/generateLevel";
import GameActionButtonsSection from "./components/GameActionButtonsSection";
import { useGameState } from "./components/GameStateProvider";

const App = () => {
  const [stage, setStage] = useState<Level | null>(null);
  const { onWinStateChange } = useGameState();

  const { blocksMap, win, rotateBlock } = useBoard(
    stage || { initial: {}, winState: [] },
  );

  const generator = useMemo(() => new LevelGenerator(), []);

  useEffect(() => {
    generateNewLevel();
  }, []);

  useEffect(() => {
    onWinStateChange(win);
  }, [win]);

  function generateNewLevel() {
    setStage(generator.generate());
  }

  function replayLevel() {
    setStage((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        initial: { ...prev.initial },
        winState: [...prev.winState],
      };
    });
  }

  return (
    <main className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#fce6d2]">
      <div className="relative flex h-full w-full flex-col items-center justify-center">
        {/* Board */}
        <motion.div
          initial="initial"
          animate={win ? "win" : "initial"}
          variants={{
            initial: {
              y: 0,
              transition: {
                duration: 0.2,
                ease: [0.22, 1, 0.36, 1],
              },
            },
            win: {
              y: -90,
              transition: {
                duration: 0.45,
                delay: 1.5,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          className="z-10"
        >
          {blocksMap && <Board blocks={blocksMap} onRotate={rotateBlock} />}
        </motion.div>

        <AnimatePresence>
          {win && (
            <GameActionButtonsSection
              handleNewLevel={generateNewLevel}
              handleReplay={replayLevel}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};

export default App;
