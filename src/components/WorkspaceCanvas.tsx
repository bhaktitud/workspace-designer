"use client";

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";

export function WorkspaceCanvas() {
  const { selectedDesk, selectedChair, selectedAccessories } = useWorkspaceStore();
  const { setNodeRef, isOver } = useDroppable({
    id: "workspace-canvas",
  });

  const allItems = [
    ...(selectedDesk ? [selectedDesk] : []),
    ...(selectedChair ? [selectedChair] : []),
    ...selectedAccessories
  ].sort((a, b) => a.layerIndex - b.layerIndex);

  const getStyleForCategory = (category: string, name: string) => {
    if (category === 'desk') return { width: '800px', height: '500px', bottom: '0px' };
    if (category === 'chair') return { width: '300px', height: '400px', bottom: '-40px' };
    if (category === 'accessory') {
      if (name.includes("Monitor")) return { width: '400px', height: '300px', bottom: '260px' };
      if (name.includes("Plant")) return { width: '250px', height: '300px', bottom: '200px', left: '5%' };
    }
    return { width: '200px', height: '200px', bottom: '200px' };
  };

  return (
    <div 
      ref={setNodeRef}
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

      <div className="relative w-[1000px] h-[700px] flex items-end justify-center pb-20 pointer-events-none">
        <AnimatePresence>
          {allItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
              className="absolute drop-shadow-2xl"
              style={{ 
                zIndex: item.layerIndex,
                ...getStyleForCategory(item.category, item.name)
              }}
            >
              <Image 
                src={item.imageUrl} 
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain mix-blend-multiply pointer-events-none"
                priority
              />
            </motion.div>
          ))}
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
