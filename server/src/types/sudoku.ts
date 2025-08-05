
export type CellValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | null;

export interface SudokuCell {
  value: CellValue;
  isPrefilled: boolean;
  isError: boolean;
  isCorrect: boolean;
  isInCompletedBox: boolean;
  notes: CellValue[];
}
export interface GameRecord {
  playerName: string;
  score: number;
  difficulty: Difficulty;
  time: number;
}
export type SudokuBoard = SudokuCell[][];

export type Difficulty = 'beginner' | 'intermediate' | 'hard' | 'expert';