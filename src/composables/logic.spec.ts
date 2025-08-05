import { describe, it, expect } from 'vitest';
import { isValid, generateSudoku } from './logic';
import type { SudokuBoard } from '../types/sudoku';

const createTestBoard = (): SudokuBoard => {
  return Array(9).fill(null).map(() => 
    Array(9).fill(null).map(() => ({
      value: null, isPrefilled: false, isError: false, isCorrect: false, isInCompletedBox: false, notes: []
    }))
  );
};

// --- isValid Fonksiyonu Testleri ---
describe('isValid', () => {
  it('boş bir hücreye geçerli bir sayi yerleştirildiğinde true dönmeli', () => {
    const board = createTestBoard();
    board[0][1].value = 5;
    expect(isValid(board, 0, 0, 1)).toBe(true);
  });

  it('ayni satirda mevcut bir sayi yerleştirildiğinde false dönmeli', () => {
    const board = createTestBoard();
    board[0][5].value = 8;
    expect(isValid(board, 0, 0, 8)).toBe(false);
  });

  it('ayni sütunda mevcut bir sayi yerleştirildiğinde false dönmeli', () => {
    const board = createTestBoard();
    board[5][0].value = 8;
    expect(isValid(board, 0, 0, 8)).toBe(false);
  });

  it('ayni 3x3 kutuda mevcut bir sayi yerleştirildiğinde false dönmeli', () => {
    const board = createTestBoard();
    board[1][1].value = 8;
    expect(isValid(board, 0, 0, 8)).toBe(false);
  });

  it('dolu bir hücreye kendi değerini koymaya çalişmanin geçerli olduğunu söylemeli', () => {
    const board = createTestBoard();
    board[0][0].value = 5;
    expect(isValid(board, 0, 0, 5)).toBe(true);
  });
});


// --- generateSudoku Fonksiyonu Testleri ---
describe('generateSudoku', () => {
  it('belirtilen zorlukta geçerli bir bulmaca ve çözüm nesnesi döndürmeli', () => {
    const difficulty = 'beginner';
    const result = generateSudoku(difficulty);

    // Dönen nesne doğru yapıda mı?
    expect(result).toHaveProperty('puzzle');
    expect(result).toHaveProperty('solution');

    // Bulmaca 9x9 bir dizi mi?
    expect(result.puzzle.length).toBe(9);
    expect(result.puzzle[0].length).toBe(9);

    // Başlangıç zorluğu için dolu hücre sayısı doğru aralıkta mı? (36-40)
    const filledCells = result.puzzle.flat().filter(cell => cell.value !== null).length;
    expect(filledCells).toBeGreaterThanOrEqual(36);
    expect(filledCells).toBeLessThanOrEqual(40);
  });
});