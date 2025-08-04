import { defineStore } from 'pinia';
import { generateSudoku } from '../composables/logic';
import type { SudokuBoard, Difficulty, CellValue, GameRecord } from '../types/sudoku';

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
    records: []
  }),

  getters: {
    remainingHints: (state): number => {
      const maxHints = 50;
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
    /**
     * Yeni bir oyun başlatır.
     * @param newDifficulty İsteğe bağlı yeni zorluk seviyesi.
     */

    loadRecords() {
      const savedRecords = localStorage.getItem('sudoku-records');
      if (savedRecords) {
        this.records = JSON.parse(savedRecords);
      }
    },
    saveRecord(newRecord: GameRecord) {
      // Yeni skoru ekle, puana göre büyükten küçüğe sırala ve sadece ilk 3'ü tut
      const updatedRecords = [...this.records, newRecord]
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      this.records = updatedRecords;
      localStorage.setItem('sudoku-records', JSON.stringify(this.records));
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
      // Çözümümüz ise 'solution'
      this.initialBoard = solution;

      // Tüm istatistikleri sıfırla
      this.score = 0;
      this.timeElapsed = 0;
      this.mistakes = 0;
      this.hintsUsed = 0;
      this.selectedCell = null;
      this.startTimer();
      
      console.log(`Yeni oyun oluşturuldu: ${this.difficulty}`);
    },
     finalizeScore() {
      if (!this.isGameWon || this.isGameComplete) return; // Sadece oyun kazanıldıysa çalış

      const timeBonus = 500 - this.timeElapsed;
      this.score += timeBonus;
      this.isGameComplete = true;
      this.stopTimer();

      const newRecord: GameRecord = {
        playerName: 'Oyuncu', // Şimdilik sabit bir isim
        score: this.score,
        difficulty: this.difficulty,
        time: this.timeElapsed,
      };
      this.saveRecord(newRecord);
    },
    resetCell(row: number, col: number) {
      if (!this.board) return;

      const cell = this.board[row][col];
      
      cell.value = null;
      cell.isError = false;
      cell.isCorrect = false;

      this.validateBoard();
    },
    selectCell(row: number, col: number) {
      if (this.board && !this.board[row][col].isPrefilled) {
        this.selectedCell = { row, col };
      }
    },
    updateSelectedCellValue(value: CellValue) {
      if (!this.selectedCell || !this.board) return;
      const { row, col } = this.selectedCell;
      
      this.board[row][col].value = value;
      // Değer silindiğinde hata ve doğru durumunu sıfırla
      if (value === null) {
        this.board[row][col].isError = false;
        this.board[row][col].isCorrect = false;
      }
      this.validateBoard();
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
      // İpucu hakkı bittiyse veya oyun kazanıldıysa bir şey yapma
      if (this.remainingHints <= 0 || this.isGameWon) {
        return;
      }
      if (!this.board || !this.initialBoard) return;

      //Boş hücreleri bul
      const emptyCells: { row: number, col: number }[] = [];
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          if (this.board[i][j].value === null) {
            emptyCells.push({ row: i, col: j });
          }
        }
      }

      // Hiç boş hücre kalmadıysa bir şey yapma
      if (emptyCells.length === 0) {
        return;
      }

      // Rastgele bir boş hücre seç
      const randomIndex = Math.floor(Math.random() * emptyCells.length);
      const { row, col } = emptyCells[randomIndex];

      //hücrenin çözümünü al
      const solutionValue = this.initialBoard[row][col].value;

      //Hücreyi güncelle ve 'prefilled' gibi davranmasını sağla
      const cell = this.board[row][col];
      cell.value = solutionValue;
      cell.isCorrect = true; // Doğru olduğu için işaretle
      cell.isError = false;
      cell.isPrefilled = true; // İpucu ile gelen hücre değiştirilemesin

      //Ceza puanı kısmı
      this.hintsUsed++;
      const penalty = this.hintsUsed + 2;
      this.score -= penalty;

      //Tahtayı yeniden doğrula
      this.validateBoard();
    },
    validateBoard() {
      if (!this.board || !this.initialBoard) return;
      this.score = 0;

      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          const cell = this.board[i][j];
          if (!cell.isPrefilled && cell.value !== null) {
            const solutionValue = this.initialBoard[i][j].value;
            
            if (cell.value === solutionValue) {
              cell.isError = false;
              cell.isCorrect = true;
              this.score += 5;
            } else {
              cell.isError = true;
              cell.isCorrect = false;
              this.score -= 1;
            }
          }
        }
      }
    },
  },
});