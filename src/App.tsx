import { useEffect, useState } from "react";
import useBoard from "./hooks/useBoard";
import Board from "./components/Board";
import generateLevel from "./utils/generateLevel";
import type { Level } from "./@types";

const App = () => {
    const [stage, setStage] = useState<Level | null>(null);
    const { board, win, rotateBlock } = useBoard(stage || { initial: {}, winState: [] });
    useEffect(() => {
        createNewLevel()
    }, [])

    function createNewLevel() {
        const level = generateLevel();
        setStage(level);
    }

    return (
        <div className="h-screen w-full flex items-center justify-center bg-[#fce6d2]">
            {board && <Board data={board} winState={win} rotateBlock={rotateBlock} />}
            <div>

                <button onClick={() => {

                    // setInterval(() => {
                    createNewLevel()
                    // }, 300);

                }}>generate new level</button>
            </div>
        </div>
    );
}

export default App;
