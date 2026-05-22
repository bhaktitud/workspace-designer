import React, { useRef, useState } from 'react';
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { FurnitureModel } from "./FurnitureModels";
import { Room } from "./Room";
import { OrbitControls, TransformControls } from "@react-three/drei";
import * as THREE from "three";

function InteractiveFurniture({ 
  item, 
  isActive, 
  transformMode 
}: { 
  item: PlacedProduct; 
  isActive: boolean; 
  transformMode: "translate" | "rotate" 
}) {
  const { setActiveItem, updateItemPosition, updateItemRotation } = useWorkspaceStore();
  const groupRef = useRef<THREE.Group>(null);

  return (
    <>
      {isActive && (
        <TransformControls
          object={groupRef}
          mode={transformMode}
          showY={transformMode === "translate" ? false : true} 
          showZ={transformMode === "translate" ? true : false} 
          onDraggingChanged={(e) => {
            if (!e?.value && groupRef.current) {
              const pos = groupRef.current.position;
              const rot = groupRef.current.rotation;
              updateItemPosition(item.id, [pos.x, pos.y, pos.z]);
              updateItemRotation(item.id, [rot.x, rot.y, rot.z]);
            }
          }}
        />
      )}
      
      <group 
        ref={groupRef}
        position={new THREE.Vector3(...item.position)} 
        rotation={new THREE.Euler(...item.rotation)}
        onClick={(e) => { 
          e.stopPropagation(); 
          setActiveItem(item.id); 
        }}
        onPointerMissed={(e) => { 
          if (e.type === 'click' && isActive) setActiveItem(null);
        }}
      >
        <FurnitureModel category={item.category} name={item.name} />
        {/* Selection Highlight */}
        {isActive && (
          <mesh position={[0, -0.38, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <ringGeometry args={[0.5, 0.6, 32]} />
            <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
          </mesh>
        )}
      </group>
    </>
  );
}

export function Scene({ transformMode }: { transformMode: "translate" | "rotate" }) {
  const { selectedDesk, selectedChair, selectedAccessories, activeItemId } = useWorkspaceStore();
  
  const allItems = [
    ...(selectedDesk ? [selectedDesk] : []),
    ...(selectedChair ? [selectedChair] : []),
    ...selectedAccessories
  ];

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1} 
        castShadow 
        shadow-mapSize-width={2048} 
        shadow-mapSize-height={2048} 
        shadow-camera-near={0.5} 
        shadow-camera-far={50} 
        shadow-camera-left={-5} 
        shadow-camera-right={5} 
        shadow-camera-top={5} 
        shadow-camera-bottom={-5} 
      />

      {/* Environment */}
      <Room />

      {/* Camera Controls */}
      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2 - 0.1} maxDistance={10} minDistance={2} />

      {/* Furniture */}
      {allItems.map((item) => (
        <InteractiveFurniture 
          key={item.id} 
          item={item} 
          isActive={activeItemId === item.id} 
          transformMode={transformMode} 
        />
      ))}
    </>
  );
}
