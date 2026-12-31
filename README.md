# Blackjack Game

A simple browser-based Blackjack game built with HTML, JavaScript, Tailwind CSS, and Vite.

## Features

- Start a new Blackjack round
- Draw additional cards
- Display the player's cards and current sum
- Show game status messages for active rounds, Blackjack, and losing hands
- Responsive styling with Tailwind CSS

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) with npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/khairi-coder/Blackpot-game.git
cd Blackpot-game
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

### Build for Production

```bash
npm run build
```

The production build is generated in the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

## How to Play

1. Select **Start Game** to receive two cards.
2. The game displays the cards and their sum.
3. Select **New Card** to draw another card.
4. Try to reach a sum of 21 without exceeding it.
   - A sum of 21 produces a Blackjack win.
   - A sum greater than 21 means the player is out of the game.

## Project Structure

- `index.html` - Page markup and game controls
- `script.js` - Blackjack game logic
- `style.css` - Tailwind CSS entry stylesheet
- `vite.config.js` - Vite and Tailwind configuration

## License

No license is currently specified for this project.