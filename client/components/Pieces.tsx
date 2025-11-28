import React, { useMemo } from 'react';
import { COLORS } from '../constants';
import { PieceProps } from '../types';

// Reusable Materials to ensure performance and visual consistency
const Materials = {
  DarkWood: <meshStandardMaterial color={COLORS.pieceDarkWood} roughness={0.2} metalness={0.1} />,
  LightWood: <meshStandardMaterial color={COLORS.pieceLightWood} roughness={0.3} metalness={0.1} />,
  Gold: <meshStandardMaterial color={COLORS.pieceDarkMetal} roughness={0.1} metalness={0.8} />,
  Silver: <meshStandardMaterial color={COLORS.pieceLightMetal} roughness={0.1} metalness={0.8} />,
};

const Base: React.FC<{ color: 'w' | 'b'; scale?: number }> = ({ color, scale = 1 }) => {
  return (
    <group scale={[scale, scale, scale]}>
      {/* Bottom Metal Ring */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.45, 0.5, 0.2, 32]} />
        {color === 'w' ? Materials.Silver : Materials.Gold}
      </mesh>
      {/* Main Wood Base */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.35, 0.45, 0.3, 32]} />
        {color === 'w' ? Materials.LightWood : Materials.DarkWood}
      </mesh>
    </group>
  );
};

const Pawn: React.FC<{ color: 'w' | 'b' }> = ({ color }) => (
  <group scale={[1.05, 1.05, 1.05]}>
    <Base color={color} />
    
    {/* Main Body - Tapered curved look */}
    <mesh position={[0, 0.7, 0]}>
      <cylinderGeometry args={[0.2, 0.42, 0.6, 32]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>

    {/* Upper Neck Transition */}
    <mesh position={[0, 1.05, 0]}>
       <cylinderGeometry args={[0.12, 0.2, 0.3, 32]} />
       {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>

    {/* Collar flared out */}
    <mesh position={[0, 1.18, 0]}>
       <cylinderGeometry args={[0.24, 0.12, 0.1, 32]} />
       {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    
    {/* Decorative Metal Ring */}
    <mesh position={[0, 1.22, 0]}>
       <torusGeometry args={[0.21, 0.03, 16, 32]} rotation={[Math.PI / 2, 0, 0]} />
       {color === 'w' ? Materials.Silver : Materials.Gold}
    </mesh>

    {/* Head */}
    <mesh position={[0, 1.4, 0]}>
      <sphereGeometry args={[0.28, 32, 32]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    
    {/* Top Finial */}
    <mesh position={[0, 1.68, 0]}>
      <sphereGeometry args={[0.09, 16, 16]} />
      {color === 'w' ? Materials.Silver : Materials.Gold}
    </mesh>
  </group>
);

const Rook: React.FC<{ color: 'w' | 'b' }> = ({ color }) => (
  <group scale={[1.1, 1.1, 1.1]}>
    <Base color={color} />
    <mesh position={[0, 0.8, 0]}>
      <cylinderGeometry args={[0.35, 0.35, 0.8, 32]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Turret */}
    <mesh position={[0, 1.3, 0]}>
      <cylinderGeometry args={[0.4, 0.35, 0.3, 8]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Metal Cap */}
    <mesh position={[0, 1.5, 0]}>
      <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
      {color === 'w' ? Materials.Silver : Materials.Gold}
    </mesh>
  </group>
);

const Knight: React.FC<{ color: 'w' | 'b' }> = ({ color }) => (
  <group scale={[1.1, 1.1, 1.1]}>
    <Base color={color} />
    {/* Body */}
    <mesh position={[0, 0.7, 0]}>
      <cylinderGeometry args={[0.25, 0.35, 0.6, 16]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Head (Stylized) */}
    <group position={[0, 1.1, 0.1]} rotation={[-0.2, 0, 0]}>
       <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[0.3, 0.5, 0.4]} />
          {color === 'w' ? Materials.LightWood : Materials.DarkWood}
       </mesh>
       {/* Mane (Metal) */}
       <mesh position={[0, 0.3, -0.25]}>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          {color === 'w' ? Materials.Silver : Materials.Gold}
       </mesh>
       {/* Snout */}
       <mesh position={[0, 0.1, 0.3]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.25, 0.2, 0.3]} />
          {color === 'w' ? Materials.LightWood : Materials.DarkWood}
       </mesh>
    </group>
  </group>
);

const Bishop: React.FC<{ color: 'w' | 'b' }> = ({ color }) => (
  <group scale={[1.15, 1.25, 1.15]}>
    <Base color={color} />
    <mesh position={[0, 0.8, 0]}>
      <cylinderGeometry args={[0.2, 0.35, 0.9, 16]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Head */}
    <mesh position={[0, 1.35, 0]} scale={[1, 1.5, 1]}>
      <sphereGeometry args={[0.22, 16, 16]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Hat Detail */}
    <mesh position={[0, 1.65, 0]}>
      <sphereGeometry args={[0.08, 16, 16]} />
      {color === 'w' ? Materials.Silver : Materials.Gold}
    </mesh>
  </group>
);

const Queen: React.FC<{ color: 'w' | 'b' }> = ({ color }) => (
  <group scale={[1.2, 1.35, 1.2]}>
    <Base color={color} />
    <mesh position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.25, 0.4, 1.1, 32]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Collar */}
    <mesh position={[0, 1.5, 0]}>
      <torusGeometry args={[0.25, 0.05, 16, 32]} rotation={[Math.PI / 2, 0, 0]} />
      {color === 'w' ? Materials.Silver : Materials.Gold}
    </mesh>
    {/* Crown */}
    <mesh position={[0, 1.65, 0]}>
      <sphereGeometry args={[0.25, 32, 32]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    <mesh position={[0, 1.95, 0]}>
      <sphereGeometry args={[0.1, 16, 16]} />
      {color === 'w' ? Materials.Silver : Materials.Gold}
    </mesh>
  </group>
);

const King: React.FC<{ color: 'w' | 'b' }> = ({ color }) => (
  <group scale={[1.2, 1.45, 1.2]}>
    <Base color={color} />
    <mesh position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.3, 0.45, 1.1, 32]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Cross Base */}
    <mesh position={[0, 1.55, 0]}>
      <cylinderGeometry args={[0.35, 0.1, 0.3, 4]} rotation={[0, Math.PI/4, 0]} />
      {color === 'w' ? Materials.LightWood : Materials.DarkWood}
    </mesh>
    {/* Metal Cross */}
    <group position={[0, 1.85, 0]}>
      <mesh>
        <boxGeometry args={[0.1, 0.4, 0.1]} />
        {color === 'w' ? Materials.Silver : Materials.Gold}
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.1]} />
        {color === 'w' ? Materials.Silver : Materials.Gold}
      </mesh>
    </group>
  </group>
);

export const ChessPiece: React.FC<PieceProps> = ({ position, color, type, onClick, isSelected }) => {
  const PieceComponent = useMemo(() => {
    switch (type) {
      case 'p': return Pawn;
      case 'r': return Rook;
      case 'n': return Knight;
      case 'b': return Bishop;
      case 'q': return Queen;
      case 'k': return King;
      default: return Pawn;
    }
  }, [type]);

  return (
    <group 
      position={position} 
      onClick={(e) => { e.stopPropagation(); onClick(isSelected ? null : (e.eventObject as any).square); }}
    >
      <PieceComponent color={color} />
      {isSelected && (
        <mesh position={[0, 2.5, 0]}>
           <coneGeometry args={[0.2, 0.4, 8]} rotation={[Math.PI, 0, 0]}/>
           <meshBasicMaterial color={COLORS.highlight} />
        </mesh>
      )}
    </group>
  );
};
