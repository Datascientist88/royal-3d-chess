import React, { useState, useCallback, useEffect } from 'react';
import { Chess, Square, Move } from 'chess.js';
import { GameScene } from './components/Scene';
import { PlayIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  const [chess] = useState(new Chess());
  const [fen, setFen] = useState(chess.fen());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [validMoves, setValidMoves] = useState<Move[]>([]);
  const [turn, setTurn] = useState<'w' | 'b'>('w');
  const [status, setStatus] = useState<string>('White to move');

  const updateGameStatus = useCallback(() => {
    setFen(chess.fen());
    setTurn(chess.turn());
    
    if (chess.isCheckmate()) {
      setStatus(`Checkmate! ${chess.turn() === 'w' ? 'Black' : 'White'} wins.`);
    } else if (chess.isDraw()) {
      setStatus('Draw!');
    } else if (chess.isCheck()) {
      setStatus(`${chess.turn() === 'w' ? 'White' : 'Black'} is in Check!`);
    } else {
      setStatus(`${chess.turn() === 'w' ? 'White' : 'Black'}'s turn`);
    }
  }, [chess]);

  const handleSquareClick = (square: Square) => {
    // If we have a selected square, try to move there
    if (selectedSquare) {
      try {
        const move = chess.move({
          from: selectedSquare,
          to: square,
          promotion: 'q', // Always promote to queen for simplicity in this UI
        });

        if (move) {
          updateGameStatus();
          setSelectedSquare(null);
          setValidMoves([]);
          return;
        }
      } catch (e) {
        // Invalid move, ignore or re-select if it's a piece of own color
      }
    }

    // Select a piece
    const piece = chess.get(square);
    if (piece && piece.color === chess.turn()) {
      setSelectedSquare(square);
      const moves = chess.moves({ square, verbose: true }) as Move[];
      setValidMoves(moves);
    } else {
      // Clicked empty square or enemy piece without a valid move
      setSelectedSquare(null);
      setValidMoves([]);
    }
  };

  const resetGame = () => {
    chess.reset();
    updateGameStatus();
    setSelectedSquare(null);
    setValidMoves([]);
  };

  return (
    <div className="relative w-full h-screen flex flex-col overflow-hidden">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <GameScene 
          chess={chess}
          validMoves={validMoves}
          selectedSquare={selectedSquare}
          onSquareClick={handleSquareClick}
          onPieceClick={handleSquareClick}
        />
      </div>

      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-4 z-10 pointer-events-none flex justify-between items-start">
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-stone-200 pointer-events-auto max-w-xs">
          <h1 className="text-2xl font-serif font-bold text-stone-800 mb-2">Royal Chess</h1>
          <div className="flex items-center space-x-2 mb-4">
             <div className={`w-3 h-3 rounded-full ${turn === 'w' ? 'bg-orange-100 border-2 border-orange-300' : 'bg-stone-800'}`}></div>
             <p className="text-stone-700 font-medium">{status}</p>
          </div>
          
          <div className="text-xs text-stone-500 mb-4">
            <p>• Drag to Rotate</p>
            <p>• Scroll to Zoom</p>
            <p>• Click pieces to move</p>
          </div>

          <button 
            onClick={resetGame}
            className="flex items-center justify-center w-full px-4 py-2 bg-stone-800 hover:bg-stone-700 text-white rounded-lg transition-colors font-semibold"
          >
            <ArrowPathIcon className="w-5 h-5 mr-2" />
            New Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
