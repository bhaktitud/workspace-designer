import React from 'react';
import { useWorkspaceStore } from "@/store/useWorkspaceStore";

export function Room() {
  const { setActiveItem } = useWorkspaceStore();

  return (
    <group>
      {/* Floor */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.4, 0]} 
        receiveShadow
        onPointerDown={(e) => {
          e.stopPropagation();
          setActiveItem(null);
        }}
      >
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2, -5]} receiveShadow>
        <boxGeometry args={[10, 5, 0.1]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-5, 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[10, 5, 0.1]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
    </group>
  );
}
