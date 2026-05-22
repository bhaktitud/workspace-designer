"use client";

import { useEffect, Suspense } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { Canvas } from "@react-three/fiber";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { Scene } from "./3d/Scene";
import { Trash2 } from "lucide-react";

export function WorkspaceCanvas() {
  const { activeItemId, removeItem, setActiveItem } = useWorkspaceStore();
  
  const { setNodeRef, isOver } = useDroppable({
    id: "workspace-canvas",
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.key === "Backspace" || e.key === "Delete") && activeItemId) {
        removeItem(activeItemId);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItemId, removeItem]);

  return (
    <div 
      ref={setNodeRef}
      className={cn(
        "w-full h-full flex items-center justify-center relative transition-colors duration-300",
        isOver ? "bg-blue-50" : "bg-gray-100"
      )}
    >
      {/* Drop Zone Indicator */}
      {isOver && (
        <div className="absolute inset-4 border-4 border-dashed border-blue-300 rounded-3xl z-10 pointer-events-none" />
      )}

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas shadows camera={{ position: [5, 4, 5], fov: 45 }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
      
      {/* 2D HTML UI Overlay for Active Item */}
      {activeItemId && (
        <div className="absolute top-6 left-6 z-20">
           <button 
             onClick={() => removeItem(activeItemId)}
             className="bg-white text-red-500 px-4 py-2 rounded-xl shadow-lg font-medium flex items-center gap-2 hover:bg-red-50 transition-colors border border-red-100"
           >
             <Trash2 className="w-4 h-4" />
             Remove Selected
           </button>
        </div>
      )}
    </div>
  );
}
