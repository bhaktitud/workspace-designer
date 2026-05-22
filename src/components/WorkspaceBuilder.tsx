"use client";

import { useState, useEffect } from "react";
import { DndContext, DragEndEvent, DragStartEvent, DragOverlay, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { WorkspaceCanvas } from "@/components/WorkspaceCanvas";
import { ProductSidebar } from "@/components/ProductSidebar";
import { SummaryModal } from "@/components/SummaryModal";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { PRODUCTS } from "@/data/products";
import Image from "next/image";

export function WorkspaceBuilder() {
  const { setDesk, setChair, addAccessory } = useWorkspaceStore();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // This prevents dnd-kit from stealing clicks and 3D drags!
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    // If dropped over the canvas
    if (over && over.id === "workspace-canvas") {
      const product = PRODUCTS.find(p => p.id === active.id);
      if (product) {
        if (product.category === "desk") setDesk(product);
        else if (product.category === "chair") setChair(product);
        else addAccessory(product);
      }
    }
  };

  const activeProduct = activeId ? PRODUCTS.find(p => p.id === activeId) : null;

  if (!mounted) return <div className="flex h-screen bg-gray-50 w-full" />;

  return (
    <DndContext id="workspace-dnd" sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <main className="flex h-screen bg-gray-50 overflow-hidden font-sans">
        {/* Canvas Area */}
        <div className="flex-1 relative">
          <WorkspaceCanvas />
          <SummaryModal />
        </div>

        {/* Sidebar Area */}
        <div className="w-[400px] bg-white shadow-2xl z-10 flex flex-col border-l border-gray-100">
          <div className="p-6 border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">monis.rent</h1>
            </div>
            <p className="text-sm text-gray-500 font-medium">Drag items to design your workspace</p>
          </div>
          <ProductSidebar />
        </div>
      </main>

      <DragOverlay dropAnimation={null}>
        {activeProduct ? (
          <div className="w-32 h-32 relative bg-white rounded-2xl shadow-2xl p-2 border-2 border-blue-500 flex items-center justify-center opacity-90 scale-105 cursor-grabbing">
            <Image 
              src={activeProduct.imageUrl} 
              alt={activeProduct.name}
              fill
              sizes="128px"
              className="object-contain p-2 mix-blend-multiply"
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
