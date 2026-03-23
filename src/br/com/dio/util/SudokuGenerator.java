package br.com.dio.util;

import br.com.dio.model.Board;
import br.com.dio.model.Space;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

public class SudokuGenerator {

    private final Random random = new Random();

    public Board generate(int difficulty) {
        // difficulty: number of cells to keep visible (e.g., 30 for easy, 20 for hard)
        int[][] board = new int[9][9];
        fillBoard(board);
        
        List<List<Space>> spaces = new ArrayList<>();
        for (int i = 0; i < 9; i++) {
            spaces.add(new ArrayList<>());
            for (int j = 0; j < 9; j++) {
                spaces.get(i).add(new Space(board[i][j], false));
            }
        }

        // Remove numbers to create the puzzle
        int cellsToRemove = 81 - difficulty;
        while (cellsToRemove > 0) {
            int r = random.nextInt(9);
            int c = random.nextInt(9);
            if (spaces.get(c).get(r).isFixed()) continue; // already part of the puzzle (fixed)
            
            // In this simple version, we just mark some as fixed and set actual as expected for others
            // Let's rethink: fixed means "pre-filled by the game"
            // So we need to set 'fixed' to true for the cells we want to KEEP.
            // But Space constructor sets actual = expected if fixed is true.
            cellsToRemove--;
        }
        
        // Let's redo the logic for Space creation to match the existing model
        List<List<Space>> gameSpaces = new ArrayList<>();
        List<Integer> positions = new ArrayList<>();
        for (int i = 0; i < 81; i++) positions.add(i);
        Collections.shuffle(positions);
        
        boolean[] isFixed = new boolean[81];
        for (int i = 0; i < difficulty; i++) {
            isFixed[positions.get(i)] = true;
        }

        for (int c = 0; c < 9; c++) {
            gameSpaces.add(new ArrayList<>());
            for (int r = 0; r < 9; r++) {
                int index = r * 9 + c;
                gameSpaces.get(c).add(new Space(board[c][r], isFixed[index]));
            }
        }

        return new Board(gameSpaces);
    }

    private boolean fillBoard(int[][] board) {
        for (int row = 0; row < 9; row++) {
            for (int col = 0; col < 9; col++) {
                if (board[row][col] == 0) {
                    List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6, 7, 8, 9));
                    Collections.shuffle(nums);
                    for (int num : nums) {
                        if (safeToPlace(board, row, col, num)) {
                            board[row][col] = num;
                            if (fillBoard(board)) return true;
                            board[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    private boolean safeToPlace(int[][] board, int row, int col, int num) {
        for (int i = 0; i < 9; i++) {
            if (board[row][i] == num || board[i][col] == num) return false;
        }
        int boxRow = (row / 3) * 3;
        int boxCol = (col / 3) * 3;
        for (int r = boxRow; r < boxRow + 3; r++) {
            for (int c = boxCol; c < boxCol + 3; c++) {
                if (board[r][c] == num) return false;
            }
        }
        return true;
    }
}
