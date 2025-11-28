import { Chess, Square, Move } from 'chess.js';

export interface GameState {
  fen: string;
  isGameOver: boolean;
  turn: 'w' | 'b';
  inCheck: boolean;
  winner: 'w' | 'b' | 'draw' | null;
}

export interface PieceProps {
  position: [number, number, number];
  color: 'w' | 'b';
  type: 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
  square: Square;
  onClick: (square: Square) => void;
  isSelected: boolean;
}

export interface BoardProps {
  chess: Chess;
  onSquareClick: (square: Square) => void;
  selectedSquare: Square | null;
  validMoves: Move[];
}
