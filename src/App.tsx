import { useState } from "react";
import useBoard from "./hooks/useBoard";
import { LEVELS_DATA } from "./data/levels";
import Board from "./components/Board";

const App = () => {
    const [level, setLevel] = useState(0);
    const { board, rotateBlock } = useBoard(LEVELS_DATA[level]);

    return (
        <div className="h-screen w-full flex items-center justify-center bg-pink-200">
            {board && <Board data={board} rotateBlock={rotateBlock} />}
        </div>
    );
}

export default App;
