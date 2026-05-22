import React, { useRef, useState } from 'react';
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { FurnitureModel } from "./FurnitureModels";
import { Room } from "./Room";
import { OrbitControls, TransformControls } from "@react-three/drei";
import * as THREE from "three";

export function Scene() {
  const { selectedDesk, selectedChair, selectedAccessories, activeItemId, setActiveItem, updateItemPosition } = useWorkspaceStore();
  const [isDragging, setIsDragging] = useState(false);
  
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
      <OrbitControls makeDefault enabled={!isDragging} minPolarAngle={0} maxPolarAngle={Math.PI / 2 - 0.1} maxDistance={10} minDistance={2} />

      {/* Furniture */}
      {allItems.map((item) => {
        const isActive = activeItemId === item.id;
        
        return (
          <React.Fragment key={item.id}>
            {isActive ? (
              <TransformControls
                mode="translate"
                showY={false} // Only move on X/Z floor plane
                position={new THREE.Vector3(...item.position)}
                onDraggingChanged={(e) => {
                  setIsDragging(!!e?.value);
                  if (!e?.value && e?.target) {
                    // Just finished dragging, save the new position
                    const pos = e.target.object.position;
                    updateItemPosition(item.id, [pos.x, pos.y, pos.z]);
                  }
                }}
              >
                <group 
                  onClick={(e) => { e.stopPropagation(); }}
                  onPointerMissed={(e) => { if (e.type === 'click') setActiveItem(null) }}
                >
                  <FurnitureModel category={item.category} name={item.name} />
                  {/* Selection Highlight */}
                  <mesh position={[0, -0.38, 0]} rotation={[-Math.PI/2, 0, 0]}>
                    <ringGeometry args={[0.5, 0.6, 32]} />
                    <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
                  </mesh>
                </group>
              </TransformControls>
            ) : (
              <group 
                position={new THREE.Vector3(...item.position)} 
                onClick={(e) => { e.stopPropagation(); setActiveItem(item.id); }}
              >
                <FurnitureModel category={item.category} name={item.name} />
              </group>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
}
