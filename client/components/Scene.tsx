import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Stars } from '@react-three/drei';
import { Board } from './Board';
import { ChessPiece } from './Pieces';
import { Chess, Square, Move } from 'chess.js';
import { DIMENSIONS, COLORS } from '../constants';
import * as THREE from 'three';

interface SceneProps {
  chess: Chess;
  validMoves: Move[];
  selectedSquare: Square | null;
  onSquareClick: (sq: Square) => void;
  onPieceClick: (sq: Square) => void;
}

const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <spotLight 
        position={[10, 15, 10]} 
        angle={0.3} 
        penumbra={0.5} 
        intensity={1.5} 
        castShadow 
        shadow-mapSize={[2048, 2048]}
        color="#fff0dd" // Warm light
      />
      <pointLight position={[-10, 5, -10]} intensity={0.5} color="#dbeeff" />
    </>
  );
};

const BoardContent: React.FC<SceneProps> = ({ chess, validMoves, selectedSquare, onSquareClick, onPieceClick }) => {
  const boardState = chess.board();

  // Map 2D array to 3D pieces
  const pieces = [];
  
  boardState.forEach((row, rIndex) => {
    row.forEach((piece, cIndex) => {
      if (piece) {
        // Calculate Position
        const x = (cIndex - 3.5) * DIMENSIONS.squareSize;
        const z = (7 - rIndex - 3.5) * DIMENSIONS.squareSize;
        const squareName = String.fromCharCode(97 + cIndex) + (8 - rIndex) as Square;
        
        pieces.push(
          <ChessPiece
            key={`${squareName}-${piece.type}-${piece.color}`}
            position={[x, 0, z]}
            type={piece.type}
            color={piece.color}
            square={squareName}
            onClick={() => onPieceClick(squareName)}
            isSelected={selectedSquare === squareName}
          />
        );
      }
    });
  });

  return (
    <group>
      <Board 
        chess={chess} 
        onSquareClick={onSquareClick} 
        selectedSquare={selectedSquare}
        validMoves={validMoves}
      />
      {pieces}
    </group>
  );
};

export const GameScene: React.FC<SceneProps> = (props) => {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 12, 10], fov: 45 }}
        gl={{ toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
      >
        <color attach="background" args={[COLORS.background]} />
        <Suspense fallback={null}>
          <Lights />
          <Environment preset="city" blur={1} /> 
          {/* City preset gives good reflections for the gold/silver without being distracting */}
          
          <group position={[0, -1, 0]}>
             <BoardContent {...props} />
             <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.5} far={10} color="#000000" />
          </group>

          <OrbitControls 
            minPolarAngle={0} 
            maxPolarAngle={Math.PI / 2 - 0.1} // Prevent going under the board
            minDistance={5}
            maxDistance={25}
            enablePan={false}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
