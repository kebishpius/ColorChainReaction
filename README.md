# Color Chain Reaction

A fast-paced 3D puzzle game where players create chain reactions by clearing connected colored squares before the grid fills up.

## How to Play

### Objective
Clear connected colored squares to prevent the grid from filling up and achieve the highest score possible.

### Game Mechanics

1. **The Grid**: A 6x6 grid of colored squares in 4 different colors (red, blue, green, yellow)

2. **Chain Reactions**: Click on any colored square to start a chain reaction
   - All connected squares of the same color (horizontally or vertically adjacent) will disappear
   - The more squares in the chain, the higher your score

3. **Rising Rows**: New rows of colored squares continuously rise from the bottom
   - The speed increases as your level goes up
   - If squares reach the top of the grid, the game ends

4. **Scoring**: 
   - Base score: 10 points per square cleared
   - Bonus: 2x multiplier for chains of 5+ squares
   - Level progression: Every 500 points increases the level and game speed

5. **Power-ups**: Large chain reactions (8+ squares) trigger special effects

### Controls

- **Mouse**: Click on colored squares to trigger chain reactions
- **Sound Toggle**: Click the volume icon to mute/unmute sound effects
- **Restart**: Click the restart icon to start a new game

### Strategy Tips

- Look for opportunities to create large chain reactions
- Plan ahead to set up bigger combinations
- Clear squares strategically to prevent the grid from filling up
- Focus on areas where squares are building up quickly

## Technical Details

### Built With
- **React** - UI framework
- **Three.js** - 3D graphics rendering
- **@react-three/fiber** - React renderer for Three.js
- **TypeScript** - Type safety and development experience
- **Tailwind CSS** - Styling and UI components

### Game Features
- Smooth 3D animations and effects
- Responsive design for desktop and mobile
- Sound effects and background music
- Real-time score tracking and level progression
- Particle effects for visual feedback
- Mobile-friendly touch controls

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
