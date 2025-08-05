
import type { SudokuBoard, CellValue, Difficulty } from '../types/sudoku';

export function isValid(board: SudokuBoard, row: number, col: number, num: CellValue): boolean {
  if (num === null) return true;

  // 1. Kural: Satır kontrolü (kendisi hariç)
  for (let x = 0; x < 9; x++) {
    if (x !== col && board[row][x].value === num) {
      return false;
    }
  }

  // 2. Kural: Sütun kontrolü (kendisi hariç)
  for (let x = 0; x < 9; x++) {
    if (x !== row && board[x][col].value === num) {
      return false;
    }
  }

  // 3. Kural: 3x3 Kutu kontrolü
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      // Eğer baktığımız koordinat, kontrol ettiğimiz hücrenin kendisiyse, bu adımı atla
      if (startRow + i === row && startCol + j === col) {
        continue;
      }
      // Kutudaki diğer hücrelerde aynı sayı varsa, geçersizdir
      if (board[startRow + i][startCol + j].value === num) {
        return false;
      }
    }
  }

  // Tüm kurallardan geçtiyse geçerlidir.
  return true;
}

function createEmptyBoard(): SudokuBoard {
  return Array(9).fill(null).map(() => 
    Array(9).fill(null).map(() => ({
      value: null,
      isPrefilled: false,
      isError: false,
      isCorrect: false,
      isInCompletedBox: false,
      notes: []
    }))
  );
}

/**
 * Verilen Sudoku tahtasını tamamen dolduran "backtracking" fonksiyonu.
 * @param board Doldurulacak Sudoku tahtası.
 * @returns Tahta tamamen çözülebilirse true, aksi takdirde false.
 */

function fillBoard(board: SudokuBoard): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col].value === null) {
        const numbers: CellValue[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

        numbers.sort(() => Math.random() - 0.5); // Her oyunun farklı olmasını burası sağlıyor

        for (const num of numbers) {
          if (isValid(board, row, col, num)) { 
            board[row][col].value = num;
            if (fillBoard(board)) return true;
            board[row][col].value = null;
          }
        }
        return false;
      }
    }
  }
  return true;
}


function shuffleArray(array: any[]) { //Bunu koymadığımda expert modda yeni oyun render ederken infinite loop oluyor.
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

/**
 * Zorluk seviyesine göre dolu bir tahtadan hücreleri silerek bulmaca oluşturur.
 * @param board Tamamen dolu bir Sudoku tahtası.
 * @param difficulty Zorluk seviyesi.
 */

function punchHoles(board: SudokuBoard, difficulty: Difficulty) {
  const cellsToRemove: Record<Difficulty, number> = {
    beginner: 45,
    intermediate: 52,
    hard: 56,
    expert: 59,
  };
  const holesToPunch = cellsToRemove[difficulty];

  //Tüm koordinatları bir liste olarak oluştur
  const coords = [];
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      coords.push({ row: i, col: j });
    }
  }

  // Aynı şekilde render hatası yüzünden eklendi
  shuffleArray(coords);

  for (let i = 0; i < holesToPunch; i++) {
    const { row, col } = coords[i];
    board[row][col].value = null;
    board[row][col].isPrefilled = false;
  }
}


/**
 * Yeni bir Sudoku bulmacası oluşturur ve döndürür.
 * @param difficulty Oyunun zorluk seviyesi.
 * @returns Oluşturulan bulmaca tahtası.
 */


export function generateSudoku(difficulty: Difficulty): { puzzle: SudokuBoard, solution: SudokuBoard } {
  const board = createEmptyBoard();
  fillBoard(board);
  
  // ÖNEMLİ: Delikleri açmadan önce çözümün bir kopyasını alıyoruz.
  const solution = JSON.parse(JSON.stringify(board));

  for(let i = 0; i < 9; i++) {
    for(let j = 0; j < 9; j++) {
      if(board[i][j].value !== null) {
        board[i][j].isPrefilled = true;
      }
    }
  }

  punchHoles(board, difficulty);

  // Hem bulmacayı (delikli board) hem de çözümü döndür.
  return { puzzle: board, solution: solution };
}