import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

interface GameStateContextType {
  win: boolean;
  onWinStateChange: (win: boolean) => void;
}

const GameStateContext = createContext<GameStateContextType | null>(null);

export function GameStateProvider({ children }: PropsWithChildren) {
  const [win, setWin] = useState(false);

  const onWinStateChange = useCallback(
    (win: boolean) => {
      setWin(win);
    },
    [setWin],
  );

  const value = useMemo(() => ({ win, onWinStateChange }), [win]);

  return <GameStateContext value={value}>{children}</GameStateContext>;
}

export function useGameState() {
  const context = useContext(GameStateContext);
  if (!context) throw new Error("PROVIDER ERROR!");
  return context;
}
