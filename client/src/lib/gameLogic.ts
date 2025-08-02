export interface GridSquare {
  color: string;
  id: string;
}

export type GameGrid = (GridSquare | null)[][];

const COLORS = ["red", "blue", "green", "yellow"];

export function getRandomColor(): string {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

export function createInitialGrid(size: number): GameGrid {
  const grid: GameGrid = [];
  
  // Initialize empty grid
  for (let row = 0; row < size; row++) {
    grid[row] = [];
    for (let col = 0; col < size; col++) {
      grid[row][col] = null;
    }
  }
  
  // Fill bottom 2 rows with random colors
  for (let row = size - 2; row < size; row++) {
    for (let col = 0; col < size; col++) {
      grid[row][col] = {
        color: getRandomColor(),
        id: `${row}-${col}-${Date.now()}-${Math.random()}`
      };
    }
  }
  
  return grid;
}

export function findConnectedSquares(
  grid: GameGrid, 
  startRow: number, 
  startCol: number, 
  color: string
): [number, number][] {
  const visited = new Set<string>();
  const connected: [number, number][] = [];
  const stack: [number, number][] = [[startRow, startCol]];
  
  while (stack.length > 0) {
    const [row, col] = stack.pop()!;
    const key = `${row}-${col}`;
    
    if (visited.has(key)) continue;
    if (row < 0 || row >= grid.length || col < 0 || col >= grid[0].length) continue;
    
    const square = grid[row][col];
    if (!square || square.color !== color) continue;
    
    visited.add(key);
    connected.push([row, col]);
    
    // Add adjacent squares (up, down, left, right)
    stack.push([row - 1, col]); // up
    stack.push([row + 1, col]); // down
    stack.push([row, col - 1]); // left
    stack.push([row, col + 1]); // right
  }
  
  return connected;
}

export function applyGravity(grid: GameGrid): GameGrid {
  const newGrid: GameGrid = grid.map(row => [...row]);
  
  // For each column, move squares down
  for (let col = 0; col < newGrid[0].length; col++) {
    const column = [];
    
    // Collect all non-null squares in this column
    for (let row = newGrid.length - 1; row >= 0; row--) {
      if (newGrid[row][col]) {
        column.push(newGrid[row][col]);
      }
    }
    
    // Clear the column
    for (let row = 0; row < newGrid.length; row++) {
      newGrid[row][col] = null;
    }
    
    // Place squares at the bottom
    for (let i = 0; i < column.length; i++) {
      const row = newGrid.length - 1 - i;
      newGrid[row][col] = column[i];
    }
  }
  
  return newGrid;
}

export function addNewRow(grid: GameGrid, size: number): GameGrid {
  const newGrid: GameGrid = [];
  
  // Shift all rows up
  for (let row = 0; row < size - 1; row++) {
    newGrid[row] = [...grid[row + 1]];
  }
  
  // Add new row at the bottom
  newGrid[size - 1] = [];
  for (let col = 0; col < size; col++) {
    newGrid[size - 1][col] = {
      color: getRandomColor(),
      id: `new-${Date.now()}-${col}-${Math.random()}`
    };
  }
  
  return newGrid;
}

export function isGameOver(grid: GameGrid): boolean {
  return grid[0].some(square => square !== null);
}
