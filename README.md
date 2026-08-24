# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  # Infinite Game

  A small, replayable rotation puzzle built with React, TypeScript, and Vite. Rotate the pieces on a 6x6 board until every piece matches the generated target state, then move on to a new randomly generated level.

  ![Infinite Game gameplay screenshot](./public/screenshot.png)

  > Add one screenshot at `public/screenshot.png` to replace this placeholder.

  ## Features

  - Randomly generated puzzle levels with rule-aware block placement
  - 6x6 interactive game board
  - Four piece types: `C`, `I`, `J`, and `V`
  - Click-to-rotate controls with rotation-aware win validation
  - Replay the current level or generate a new level
  - Animated block entrance, rotations, win state, bubble effect, and action buttons
  - Sound effects for piece rotation and successful completion
  - Responsive layout for desktop and mobile screens
  - TypeScript types and ESLint configuration for maintainable code

  ## How to Play

  1. Click any colored piece to rotate it clockwise.
  2. Continue rotating pieces until the board matches its target configuration.
  3. When the puzzle is solved, use **Replay** to try the same level again or **New Level** to generate another puzzle.

  The straight `I` piece is validated by its axis, so both visually equivalent horizontal or vertical rotations count as a match.

  ## Tech Stack

  - [React 19](https://react.dev/) for the user interface
  - [TypeScript](https://www.typescriptlang.org/) for static typing
  - [Vite](https://vite.dev/) for development and production builds
  - [Motion](https://motion.dev/) for UI and gameplay animation
  - [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
  - Native browser audio for sound effects

  ## Getting Started

  ### Prerequisites

  - Node.js 18 or newer
  - pnpm

  ### Installation

  ```bash
  git clone <repository-url>
  cd infinite-game
  pnpm install
  ```

  ### Run the development server

  ```bash
  pnpm dev
  ```

  Vite will print the local URL in the terminal, usually `http://localhost:5173`.

  ## Available Scripts

  | Command | Description |
  | --- | --- |
  | `pnpm dev` | Start the Vite development server with hot reload |
  | `pnpm build` | Type-check and create a production build |
  | `pnpm lint` | Run ESLint across the project |
  | `pnpm preview` | Preview the production build locally |

  ## Project Structure

  ```text
  src/
  ├── @types/                  # Shared TypeScript types
  ├── assets/shapes.tsx        # SVG definitions for puzzle pieces
  ├── components/
  │   ├── Board.tsx             # 6x6 board renderer
  │   ├── Block.tsx             # Interactive rotating piece
  │   ├── Bubble.tsx            # Completion particle animation
  │   ├── GameStateProvider.tsx # Shared win state context
  │   └── GameActionButtonsSection.tsx
  ├── data/levels.ts            # Level data types and stored level definitions
  ├── hooks/
  │   ├── useBoard.ts           # Board state, rotation, and win validation
  │   └── useSfx.ts             # Sound effect playback
  └── utils/
      ├── generateLevel.ts      # Random level generation
      ├── rules.ts              # Shape and placement rules
      └── colors.ts             # Harmonized block colors
  public/sounds/                # Bubble and rotation sound effects
  ```

  ## Level Generation

  `LevelGenerator` creates a new board by selecting valid positions, block types, and rotations according to the geometry and adjacency rules in `src/utils/rules.ts`. The generator keeps placements inside the 6x6 grid, respects edge and corner constraints, and produces a target rotation state used by the board validator.

  ## Audio

  Sound effects are stored in `public/sounds/` and loaded through `useSfx`:

  - `pop.wav` plays when a block is rotated.
  - `bubble.wav` plays during the completion effect.

  Browsers may block audio until the user interacts with the page. The game handles rejected audio playback without interrupting gameplay.

  ## Production Build

  Create and locally preview an optimized build with:

  ```bash
  pnpm build
  pnpm preview
  ```

  ## License

  No license has been specified for this project yet.
