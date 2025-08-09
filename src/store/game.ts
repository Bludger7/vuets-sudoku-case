import { defineStore } from 'pinia';
import { generateSudoku } from '../composables/logic';
import type { SudokuBoard, Difficulty, CellValue, GameRecord } from '../types/sudoku';

const API_URL = 'https://vuets-sudoku-case.onrender.com';

// state interface
interface GameState {
  board: SudokuBoard | null;
  difficulty: Difficulty;
  score: number;
  timeElapsed: number; // saniye cinsinden
  timerId: number | null;
  mistakes: number;
  hintsUsed: number;
  initialBoard: SudokuBoard | null; // Çözümü ve başlangıcı tutmak için
  selectedCell: { row: number; col: number } | null;
  gameId: number;
  isGameComplete: boolean;
  records: GameRecord[];
  history: SudokuBoard[];
  currentHistoryIndex: number;
}

export const useGameStore = defineStore('game', {
  state: (): GameState => ({
    board: null,
    difficulty: 'beginner',
    score: 0,
    timeElapsed: 0,
    timerId: null,
    mistakes: 0,
    hintsUsed: 0,
    initialBoard: null,
    gameId: 0,
    selectedCell: null,
    isGameComplete: false,
    records: [],
    history: [],
    currentHistoryIndex: -1
  }),

  getters: {
    remainingHints: (state): number => {
      const maxHints = 58;
      return maxHints - state.hintsUsed;
    },
    flatBoard: (state) => {
      if (!state.board) return [];
      return state.board.flat();
    },
    numberCounts: (state): Record<number, number> => {
      const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
      if (!state.board) return counts;

      for (const row of state.board) {
        for (const cell of row) {
          // Sadece değeri olan ve hatalı olmayan hücreleri sayar
          if (cell.value && !cell.isError) {
            counts[cell.value]++;
          }
        }
      }
      return counts;
    },
    isGameWon: (state): boolean => {
        if (!state.board) return false;
        // Tahtada hiç boş (null) veya hatalı (isError) hücre kalmadıysa oyun kazanılmıştır.
        return !state.board.flat().some(cell => cell.value === null || cell.isError);
    },
    formattedTime: (state): string => {
      const minutes = Math.floor(state.timeElapsed / 60);
      const seconds = state.timeElapsed % 60;
      // PadStart ile tek haneli sayıların başına '0' ekliyoruz (örn: 02:05)
      return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
  },
  actions: {
    updateCompletionStatus() {
      if (!this.board) return;
      // 9 büyük kutunun her biri için döngü
      for (let boxStartRow = 0; boxStartRow < 9; boxStartRow += 3) {
        for (let boxStartCol = 0; boxStartCol < 9; boxStartCol += 3) {
          
          let isBoxComplete = true;
          // Kutunun içindeki 9 hücreyi kontrol et
          for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
              const cell = this.board[boxStartRow + i][boxStartCol + j];
              // Eğer kutuda tek bir boş veya hatalı hücre varsa, o kutu tamamlanmamıştır.
              if (cell.value === null || cell.isError) {
                isBoxComplete = false;
                break;
              }
            }
            if (!isBoxComplete) break;
          }
          // Kutunun tamamlanma durumunu o kutudaki tüm hücrelere ata
          for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
              this.board[boxStartRow + i][boxStartCol + j].isInCompletedBox = isBoxComplete;
            }
          }
        }
      }
    },
    recordHistoryState() {
      this.history = this.history.slice(0, this.currentHistoryIndex + 1);
      this.history.push(JSON.parse(JSON.stringify(this.board)));
      this.currentHistoryIndex++;
    },

    async loadRecords() {
      try {
        const response = await fetch(`${API_URL}/api/records`);
        if (!response.ok) {
          throw new Error('Scores cant load on server.');
        }
        const records = await response.json();
        this.records = records;
      } catch (error) {
        console.error('Error while records loading:', error);
        this.records = [];
      }
    },

    async saveRecord(newRecord: GameRecord) {
      try {
        const response = await fetch(`${API_URL}/api/records`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newRecord),
        });

        if (!response.ok) {
          throw new Error('Scores cant saved on server.');
        }
        // Sunucudan gelen güncel ilk 3 listesini alıp state'i güncelle
        const updatedRecords = await response.json();
        this.records = updatedRecords;
      } catch (error) {
        console.error('Error while record saving:', error);
      }
    },

    createNewGame(newDifficulty?: Difficulty) {
      this.gameId++;
      this.isGameComplete = false;
      if (newDifficulty) {
        this.difficulty = newDifficulty;
      }
      
      // generateSudoku'dan gelen puzzle ve solution'ı ayrı ayrı al
      const { puzzle, solution } = generateSudoku(this.difficulty);
      
      // Görünen tahta, delikli olan 'puzzle'
      this.board = puzzle;
      this.initialBoard = solution;

      this.history = [];
      this.currentHistoryIndex = -1;
      this.recordHistoryState();

      // Tüm istatistikleri sıfırla
      this.score = 0;
      this.timeElapsed = 0;
      this.mistakes = 0;
      this.hintsUsed = 0;
      this.selectedCell = null;
      this.startTimer();
    },
     finalizeScore() {
      if (!this.isGameWon || this.isGameComplete) return; // Sadece oyun kazanıldıysa çalış

      const timeBonus = 500 - this.timeElapsed;
      this.score += timeBonus;
      this.isGameComplete = true;
      this.stopTimer();

      const newRecord: GameRecord = {
        playerName: 'Guts',
        score: this.score,
        difficulty: this.difficulty,
        time: this.timeElapsed,
      };
      this.saveRecord(newRecord);
    },
    undo() {
      if (this.currentHistoryIndex <= 0) return;

      this.currentHistoryIndex--;
      this.board = JSON.parse(JSON.stringify(this.history[this.currentHistoryIndex]));
      this.validateBoard();
    },
    redo() {
    if (this.currentHistoryIndex >= this.history.length - 1) return;

    this.currentHistoryIndex++;
    this.board = JSON.parse(JSON.stringify(this.history[this.currentHistoryIndex]));
    this.validateBoard();
  },
    resetCell(row: number, col: number) {
      if (!this.board) return;
      this.board[row][col].value = null;
      this.board[row][col].isError = false;
      this.board[row][col].isCorrect = false;

      this.validateBoard();
      this.recalculateScore();
      this.updateCompletionStatus();
      this.recordHistoryState();
    },
    selectCell(row: number, col: number) {
      if (this.board && !this.board[row][col].isPrefilled) {
        this.selectedCell = { row, col };
      }
    },
    updateSelectedCellValue(value: CellValue) {
      if (!this.selectedCell || !this.board || !this.initialBoard) return;
      const { row, col } = this.selectedCell;
      
      // Değeri atamadan önce, bu hamlenin bir hata olup olmadığını kontrol et
      const solutionValue = this.initialBoard[row][col].value;
      if (value !== null && value !== solutionValue) {
        this.mistakes++; // Hata sayacını artır
      }
      
      // Şimdi değeri ata
      this.board[row][col].value = value;
      
      this.validateBoard();      // Görsel hata durumlarını güncelle
      this.recalculateScore();   // Skoru yeni hata sayacına göre yeniden hesapla
      this.updateCompletionStatus();
      this.recordHistoryState();
    },
    startTimer() {
      if (this.timerId) {
        clearInterval(this.timerId);
      }
      this.timerId = setInterval(() => {
        this.timeElapsed++;
      }, 1000);
    },
    stopTimer() {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
    },
    useHint() {
      if (this.remainingHints <= 0 || this.isGameWon || !this.board || !this.initialBoard) return;
      
      const emptyCells: { row: number, col: number }[] = [];
      this.board.forEach((row, r_idx) => row.forEach((cell, c_idx) => {
        if (cell.value === null) emptyCells.push({ row: r_idx, col: c_idx });
      }));
      
      if (emptyCells.length === 0) return;

      const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      const solutionValue = this.initialBoard[row][col].value;

      this.board[row][col].value = solutionValue;
      this.board[row][col].isPrefilled = true;

      this.hintsUsed++;
      
      this.validateBoard();
      this.recalculateScore();
      this.updateCompletionStatus();
      this.recordHistoryState();
    },
    recalculateScore() {
      if (!this.board || !this.initialBoard) {
        this.score = 0;
        return;
      }

      let newScore = 0;
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          const cell = this.board[i][j];
          if (!cell.isPrefilled && cell.value !== null) {
            const solutionValue = this.initialBoard[i][j].value;
            if (cell.value === solutionValue) {
              newScore += 5;
            }
          }
        }
      }

      let hintPenalty = 0;
      for (let i = 1; i <= this.hintsUsed; i++) {
        hintPenalty += (i + 2);
      }

      const mistakePenalty = this.mistakes;

      this.score = newScore - hintPenalty - mistakePenalty;
    },
    validateBoard() {
      if (!this.board || !this.initialBoard) return;
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          const cell = this.board[i][j];
          if (!cell.isPrefilled && cell.value !== null) {
            const solutionValue = this.initialBoard[i][j].value;
            cell.isError = cell.value !== solutionValue;
            cell.isCorrect = cell.value === solutionValue;
          } else if (!cell.isPrefilled && cell.value === null) {
            // Boş hücrelerin hata durumu olmamalı
            cell.isError = false;
            cell.isCorrect = false;
          }
        }
      }
    },
  }
});