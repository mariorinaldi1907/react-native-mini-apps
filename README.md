# React Native Mini Apps

Four small mobile apps and a set of app wireframes, built with React Native and Expo. Each app is its own Expo project that runs on iOS, Android and the web.

| App | What it does |
|-----|--------------|
| [Food App](food-app) | Restaurant browser: a list of restaurants with photos, delivery times and price bands. Tap one to open its menu, with an out-of-stock state. Uses React Navigation (stack). |
| [Calculator](calculator-app) | iOS-style calculator with chained operations, decimals, ±, %, C/AC and a highlighted active operator. Division by zero shows `Error`. |
| [Tic-Tac-Toe](tic-tac-toe) | Two-player game with turn tracking, win and draw detection, a highlighted winning line and a "New game" button. |
| [Name Badge](name-badge) | A responsive name badge that adapts its layout to the screen size. |
| [Hotel app wireframes](hotel-app-wireframes) | Low-fidelity wireframes and the user flow for a hotel booking app. |

<p>
  <img src="food-app/screenshots/FoodApp1.png" width="200" alt="Food app restaurant list">
  <img src="food-app/screenshots/FoodApp3.png" width="200" alt="Food app menu">
  <img src="calculator-app/screenshots/Calculator1.png" width="200" alt="Calculator">
  <img src="tic-tac-toe/screenshots/TicTacToe.png" width="200" alt="Tic-tac-toe with a winning line">
</p>

## Run an app

Requirements: Node.js 18+. To try it on a phone, install the Expo Go app.

```bash
cd food-app          # or calculator-app, tic-tac-toe, name-badge
npm install
npx expo start       # scan the QR code with Expo Go, or press w for the web version
```

All apps use Expo SDK 54.

## Highlights

- **Navigation and data passing:** the food app passes each restaurant's menu sections to the menu screen through navigation params. Both screens are built from reusable cell components.
- **State machines in hooks:** the calculator tracks the current value, the stored value, the pending operator and a "ready to replace" flag with `useState`. Results are rounded to 12 significant digits, so `0.1 + 0.2` shows `0.3`.
- **Derived state:** tic-tac-toe stores only the board and the current player. The winner, the winning line and the draw state are all computed from the board on each render.

## What I learned

- Building layouts with Flexbox and `Dimensions` that work on phones of different sizes
- Structuring a multi-screen app with React Navigation
- Designing screens as wireframes before writing code

## Background

Built for the Mobile Development module of my BSc Computer Science (University of London). After submission I fixed a crash in the food app (a misspelled image path), decimal input and division by zero in the calculator, and made tic-tac-toe playable (the original only showed a fixed board).
