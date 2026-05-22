import React from 'react';

// Common Materials
const woodMaterial = <meshStandardMaterial color="#d2b48c" roughness={0.8} />;
const darkMaterial = <meshStandardMaterial color="#333333" roughness={0.5} />;
const whiteMaterial = <meshStandardMaterial color="#f0f0f0" roughness={0.2} />;
const metalMaterial = <meshStandardMaterial color="#888888" metalness={0.6} roughness={0.4} />;
const greenMaterial = <meshStandardMaterial color="#4caf50" roughness={0.9} />;

export function DeskModel() {
  return (
    <group>
      {/* Table Top */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.05, 0.8]} />
        {woodMaterial}
      </mesh>
      {/* Legs */}
      {[-0.75, 0.75].map((x, i) => (
        <React.Fragment key={i}>
          <mesh position={[x, -0.375, -0.35]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.75]} />
            {metalMaterial}
          </mesh>
          <mesh position={[x, -0.375, 0.35]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.75]} />
            {metalMaterial}
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
}

export function ChairModel() {
  return (
    <group scale={0.8} position={[0, -0.1, 0]}>
      {/* Seat */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.5, 0.05, 0.5]} />
        {darkMaterial}
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.3, -0.225]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        {darkMaterial}
      </mesh>
      {/* Base */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.5]} />
        {metalMaterial}
      </mesh>
      {/* Legs (Star shape base) */}
      {[0, Math.PI/2, Math.PI, Math.PI*1.5].map((rot, i) => (
        <mesh key={i} position={[0, -0.5, 0]} rotation={[0, rot, Math.PI/2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.5]} />
          {metalMaterial}
        </mesh>
      ))}
    </group>
  );
}

export function MonitorModel() {
  return (
    <group scale={0.6}>
      {/* Screen */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.8, 0.5, 0.05]} />
        <meshStandardMaterial color="#111" roughness={0.1} metalness={0.8} />
      </mesh>
      {/* Screen Bezel/Back */}
      <mesh position={[0, 0.3, -0.03]} castShadow>
        <boxGeometry args={[0.82, 0.52, 0.02]} />
        {whiteMaterial}
      </mesh>
      {/* Stand Neck */}
      <mesh position={[0, 0.15, -0.05]} castShadow>
        <boxGeometry args={[0.1, 0.3, 0.02]} />
        {metalMaterial}
      </mesh>
      {/* Stand Base */}
      <mesh position={[0, 0, -0.05]} castShadow>
        <boxGeometry args={[0.3, 0.02, 0.2]} />
        {metalMaterial}
      </mesh>
    </group>
  );
}

export function PlantModel() {
  return (
    <group scale={0.5}>
      {/* Pot */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.1, 0.3]} />
        {whiteMaterial}
      </mesh>
      {/* Bush/Leaves */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        {greenMaterial}
      </mesh>
      <mesh position={[0.1, 0.45, 0.1]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        {greenMaterial}
      </mesh>
    </group>
  );
}

export function FurnitureModel({ category, name }: { category: string, name: string }) {
  if (category === "desk") return <DeskModel />;
  if (category === "chair") return <ChairModel />;
  if (category === "accessory") {
    if (name.includes("Monitor") || name.includes("MacBook")) return <MonitorModel />;
    if (name.includes("Plant")) return <PlantModel />;
    return (
      <mesh castShadow>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        {darkMaterial}
      </mesh>
    );
  }
  return null;
}
