import React, { useState } from 'react';
import { Text, SafeAreaView, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';

const BOARD_SIZE = 3;
const emptyBoard = () => Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));

// All rows, columns and both diagonals as lists of [row, col] pairs.
const LINES = [
  ...[0, 1, 2].map((r) => [[r, 0], [r, 1], [r, 2]]),
  ...[0, 1, 2].map((c) => [[0, c], [1, c], [2, c]]),
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]],
];

function findWinner(board) {
  for (const line of LINES) {
    const [a, b, c] = line.map(([r, col]) => board[r][col]);
    if (a && a === b && b === c) return { player: a, line };
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState(emptyBoard);
  const [player, setPlayer] = useState('X');

  const winner = findWinner(board);
  const isDraw = !winner && board.every((row) => row.every(Boolean));
  const isWinningCell = (r, c) => winner?.line.some(([wr, wc]) => wr === r && wc === c);

  const play = (r, c) => {
    if (board[r][c] || winner) return;
    const next = board.map((row) => [...row]);
    next[r][c] = player;
    setBoard(next);
    setPlayer(player === 'X' ? 'O' : 'X');
  };

  const reset = () => {
    setBoard(emptyBoard());
    setPlayer('X');
  };

  const status = winner ? `Player ${winner.player} wins!` : isDraw ? "It's a draw" : `Player ${player}'s turn`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Text style={styles.title}>Tic-Tac-Toe</Text>
      <Text style={styles.status}>{status}</Text>
      <View style={styles.board}>
        {board.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((cell, colIndex) => (
              <TouchableOpacity
                key={colIndex}
                activeOpacity={0.7}
                onPress={() => play(rowIndex, colIndex)}
                accessibilityLabel={`Row ${rowIndex + 1}, column ${colIndex + 1}${cell ? `, ${cell}` : ''}`}
                style={[
                  styles.cell,
                  rowIndex < BOARD_SIZE - 1 && styles.borderBottom,
                  colIndex < BOARD_SIZE - 1 && styles.borderRight,
                  isWinningCell(rowIndex, colIndex) && styles.winningCell,
                ]}
              >
                <Text style={[styles.symbol, cell === 'X' ? styles.symbolX : styles.symbolO]}>{cell}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
      <TouchableOpacity style={styles.resetButton} onPress={reset}>
        <Text style={styles.resetText}>New game</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  board: {
    width: screenWidth * 0.9,
    aspectRatio: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#800020',
  },
  borderBottom: {
    borderBottomWidth: 4,
    borderColor: '#333',
  },
  borderRight: {
    borderRightWidth: 4,
    borderColor: '#333',
  },
  symbol: {
    fontSize: screenWidth * 0.15,
    fontWeight: 'bold',
  },
  symbolX: {
    color: '#FAC898',
  },
  symbolO: {
    color: 'grey',
  },
  winningCell: {
    backgroundColor: '#a8324a',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#800020',
    marginBottom: 8,
  },
  status: {
    fontSize: 20,
    color: '#333',
    marginBottom: 20,
  },
  resetButton: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
    backgroundColor: '#800020',
  },
  resetText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
