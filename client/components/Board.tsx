import React, { useMemo } from 'react';
import { Square } from 'chess.js';
import { COLORS, DIMENSIONS } from '../constants';
import { BoardProps } from '../types';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = [1, 2, 3, 4, 5, 6, 7, 8];

export const Board: React.FC<BoardProps> = ({ onSquareClick, selectedSquare, validMoves }) => {
  
  const squares = useMemo(() => {
    const sqs = [];
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const isDark = (r + f) % 2 === 1;
        const x = (f - 3.5) * DIMENSIONS.squareSize;
        const z = (7 - r - 3.5) * DIMENSIONS.squareSize; // Reverse Rank for correct orientation
        const squareName = `${FILES[f]}${r + 1}` as Square;
        
        sqs.push({
          x,
          z,
          isDark,
          name: squareName
        });
      }
    }
    return sqs;
  }, []);

  const isValidMove = (sq: Square) => {
    return validMoves.some(m => m.to === sq);
  };

  return (
    <group>
      {/* Wooden Frame / Box */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[
          8 * DIMENSIONS.squareSize + 1.5, // Width + Border
          1, // Height
          8 * DIMENSIONS.squareSize + 1.5 // Depth + Border
        ]} />
        <meshStandardMaterial 
          color={COLORS.boardFrame} 
          roughness={0.1} 
          metalness={0.1} 
        />
      </mesh>

      {/* Gold Feet */}
      {[1, -1].map(x => [1, -1].map(z => (
        <mesh 
          key={`${x}-${z}`} 
          position={[
            x * (4 * DIMENSIONS.squareSize + 0.5), 
            -1.2, 
            z * (4 * DIMENSIONS.squareSize + 0.5)
          ]}
          rotation={[0, 0, 0]}
          castShadow
        >
          {/* Decorative Foot Shape */}
          <group>
             <mesh position={[0, 0.2, 0]}>
                <sphereGeometry args={[0.5, 16, 16]} />
                <meshStandardMaterial color={COLORS.pieceDarkMetal} metalness={0.9} roughness={0.1} />
             </mesh>
             <mesh position={[0, -0.2, 0]}>
                 <cylinderGeometry args={[0.3, 0.1, 0.4, 8]} />
                 <meshStandardMaterial color={COLORS.pieceDarkMetal} metalness={0.9} roughness={0.1} />
             </mesh>
          </group>
        </mesh>
      )))}


      {/* The Playing Surface */}
      {squares.map((sq) => {
        const isSelected = selectedSquare === sq.name;
        const isPossible = isValidMove(sq.name);

        return (
          <group key={sq.name} position={[sq.x, 0.01, sq.z]}>
            <mesh 
              receiveShadow 
              onClick={(e) => {
                e.stopPropagation();
                onSquareClick(sq.name);
              }}
            >
              <boxGeometry args={[DIMENSIONS.squareSize, 0.05, DIMENSIONS.squareSize]} />
              <meshStandardMaterial 
                color={
                  isSelected 
                    ? COLORS.highlight 
                    : (sq.isDark ? COLORS.boardDark : COLORS.boardLight)
                } 
                roughness={0.2}
                metalness={0.05}
              />
            </mesh>
            
            {/* Rank/File Labels for the edge squares */}
            {/* Can be added here as Text if needed, keeping it clean for now to match image */}

            {/* Valid Move Indicator */}
            {isPossible && (
              <mesh position={[0, 0.05, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
                <meshStandardMaterial color="#57e32c" transparent opacity={0.6} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
