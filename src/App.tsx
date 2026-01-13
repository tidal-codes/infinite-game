import { useState } from "react";
import useBoard from "./hooks/useBoard";
import { LEVELS_DATA } from "./data/levels";
import Board from "./components/Board";
import generateLevel from "./utils/generateLevel";

const App = () => {
    const [level, setLevel] = useState(0);
    const [levelData, setLevelData] = useState(LEVELS_DATA[level])
    const { board, rotateBlock } = useBoard(levelData);

    function createNewLevel() {
        const level = generateLevel();
        setLevelData(level);
    }

    return (
        <div className="h-screen w-full flex items-center justify-center bg-pink-200">
            {board && <Board data={board} rotateBlock={rotateBlock} />}
            <div>

                <button onClick={() => {
                    
                        createNewLevel()

                }}>generate new level</button>
            </div>
        </div>
    );
}

export default App;
