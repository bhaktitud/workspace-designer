"use client";

import { useEffect } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { Layers, Trash2 } from "lucide-react";

export function WorkspaceCanvas() {
  const { 
    selectedDesk, selectedChair, selectedAccessories, 
    updateItemPosition, activeItemId, setActiveItem, removeItem, bringToFront
  } = useWorkspaceStore();
  
  const { setNodeRef, isOver } = useDroppable({
    id: "workspace-canvas",
  });

  const allItems = [
    ...(selectedDesk ? [selectedDesk] : []),
    ...(selectedChair ? [selectedChair] : []),
    ...selectedAccessories
  ].sort((a, b) => a.layerIndex - b.layerIndex);

  const getSizeForCategory = (category: string, name: string) => {
    if (category === 'desk') return { width: 800, height: 500 };
    if (category === 'chair') return { width: 300, height: 400 };
    if (category === 'accessory') {
      if (name.includes("Monitor")) return { width: 400, height: 300 };
      if (name.includes("Plant")) return { width: 250, height: 300 };
    }
    return { width: 200, height: 200 };
  };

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
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) {
          setActiveItem(null);
        }
      }}
      className={cn(
        "w-full h-full flex items-center justify-center relative overflow-hidden transition-colors duration-300",
        isOver ? "bg-blue-50" : "bg-gradient-to-br from-slate-100 to-gray-300"
      )}
    >
      {/* Floor gradient */}
      <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-gray-300/50 to-transparent pointer-events-none" />
      
      {/* Drop Zone Indicator */}
      {isOver && (
        <div className="absolute inset-4 border-4 border-dashed border-blue-300 rounded-3xl z-0 pointer-events-none" />
      )}

      <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
        <AnimatePresence>
          {allItems.map((item) => {
            const size = getSizeForCategory(item.category, item.name);
            const isActive = activeItemId === item.id;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
                className={cn(
                  "absolute mix-blend-multiply pointer-events-auto cursor-grab active:cursor-grabbing group",
                  isActive ? "ring-2 ring-blue-500 rounded-xl" : "hover:ring-2 hover:ring-gray-300 hover:rounded-xl"
                )}
                style={{ 
                  zIndex: item.layerIndex,
                  width: size.width,
                  height: size.height,
                  x: item.position.x,
                  y: item.position.y
                }}
                drag
                dragMomentum={false}
                onDragStart={() => setActiveItem(item.id)}
                onDragEnd={(event, info) => {
                  updateItemPosition(item.id, {
                    x: item.position.x + info.offset.x,
                    y: item.position.y + info.offset.y
                  });
                }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setActiveItem(item.id);
                }}
              >
                <Image 
                  src={item.imageUrl} 
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain pointer-events-none"
                  priority
                />
                
                {/* Floating Controls */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute -top-14 left-1/2 -translate-x-1/2 bg-slate-800 shadow-xl rounded-full px-2 py-1 flex items-center gap-1 z-50 pointer-events-auto"
                      onPointerDown={(e) => e.stopPropagation()} // Prevent dragging when clicking controls
                    >
                      <button 
                        onClick={() => bringToFront(item.id)}
                        className="p-2 hover:bg-slate-700 rounded-full text-white transition-colors"
                        title="Bring to Front"
                      >
                        <Layers className="w-4 h-4" />
                      </button>
                      <div className="w-px h-4 bg-slate-600 mx-1" />
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-red-500 rounded-full text-white transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </AnimatePresence>
        
        {allItems.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 z-0 pointer-events-none"
          >
            <div className="w-24 h-24 border-4 border-dashed border-gray-300 rounded-full flex items-center justify-center mb-6">
              <div className="w-12 h-12 border-4 border-dashed border-gray-300 rounded-full" />
            </div>
            <p className="text-2xl font-bold text-gray-400 mb-2">Blank Canvas</p>
            <p className="text-gray-500">Drag items here to start designing your workspace.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
