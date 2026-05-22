"use client";

import { useState, useEffect, Suspense } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { Canvas } from "@react-three/fiber";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { Scene } from "./3d/Scene";
import { Trash2, Move, RotateCw } from "lucide-react";

export function WorkspaceCanvas() {
  const { activeItemId, removeItem, setActiveItem } = useWorkspaceStore();
  const [transformMode, setTransformMode] = useState<"translate" | "rotate">("translate");
  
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
            <Scene transformMode={transformMode} />
          </Suspense>
        </Canvas>
      </div>
      
      {/* 2D HTML UI Overlay for Active Item */}
      {activeItemId && (
        <div className="absolute top-6 left-6 z-20 flex gap-2">
           <div className="bg-white rounded-xl shadow-lg p-1 flex items-center gap-1 border border-gray-100">
             <button 
               onClick={() => setTransformMode("translate")}
               className={cn("px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors", transformMode === "translate" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-50")}
             >
               <Move className="w-4 h-4" /> Move
             </button>
             <button 
               onClick={() => setTransformMode("rotate")}
               className={cn("px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors", transformMode === "rotate" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-50")}
             >
               <RotateCw className="w-4 h-4" /> Rotate
             </button>
           </div>

           <button 
             onClick={() => removeItem(activeItemId)}
             className="bg-white text-red-500 px-4 py-2 rounded-xl shadow-lg font-medium flex items-center gap-2 hover:bg-red-50 transition-colors border border-red-100 ml-4"
           >
             <Trash2 className="w-4 h-4" />
             Remove
           </button>
        </div>
      )}
    </div>
  );
}
