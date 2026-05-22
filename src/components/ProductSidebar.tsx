"use client";

import { PRODUCTS } from "@/data/products";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { Product } from "@/types/workspace";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CheckCircle2, GripHorizontal } from "lucide-react";
import { useDraggable } from "@dnd-kit/core";

function DraggableProductCard({ 
  product, 
  selected, 
  onToggle 
}: { 
  product: Product, 
  selected: boolean, 
  onToggle: () => void 
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: product.id,
    data: product,
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn(
        "relative flex flex-col p-3 rounded-2xl border-2 transition-all text-left group overflow-hidden cursor-grab touch-none",
        selected 
          ? "border-blue-500 bg-blue-50/50 shadow-md" 
          : "border-transparent bg-gray-50 hover:bg-gray-100 hover:shadow-sm",
        isDragging && "opacity-50 border-dashed border-gray-300 bg-gray-100 shadow-none scale-95"
      )}
      onClick={onToggle}
    >
      <div className="absolute top-2 left-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripHorizontal className="w-4 h-4 text-gray-400" />
      </div>
      {selected && (
        <div className="absolute top-2 right-2 z-10">
          <CheckCircle2 className="w-5 h-5 text-blue-500 fill-blue-100" />
        </div>
      )}
      <div className="w-full aspect-square relative mb-3 rounded-xl overflow-hidden bg-white/50 mix-blend-multiply flex items-center justify-center">
        <Image 
          src={product.imageUrl} 
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 200px"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-110 pointer-events-none"
        />
      </div>
      <div className="w-full mt-auto pointer-events-none">
        <p className="font-semibold text-sm text-gray-900 leading-tight mb-1">{product.name}</p>
        <p className="text-sm text-blue-600 font-medium">${product.price}/mo</p>
      </div>
    </div>
  );
}

export function ProductSidebar() {
  const { 
    selectedDesk, 
    selectedChair, 
    selectedAccessories,
    setDesk, 
    setChair, 
    addAccessory, 
    removeAccessory 
  } = useWorkspaceStore();

  const desks = PRODUCTS.filter(p => p.category === "desk");
  const chairs = PRODUCTS.filter(p => p.category === "chair");
  const accessories = PRODUCTS.filter(p => p.category === "accessory");

  const isSelected = (product: Product) => {
    if (product.category === "desk") return selectedDesk?.id === product.id;
    if (product.category === "chair") return selectedChair?.id === product.id;
    return selectedAccessories.some(a => a.id === product.id);
  };

  const toggleProduct = (product: Product) => {
    if (product.category === "desk") {
      setDesk(product);
    } else if (product.category === "chair") {
      setChair(product);
    } else {
      if (isSelected(product)) {
        removeAccessory(product.id);
      } else {
        addAccessory(product);
      }
    }
  };

  const renderSection = (title: string, items: Product[]) => (
    <div className="mb-10">
      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">{title}</h2>
      <div className="grid grid-cols-2 gap-3">
        {items.map(product => (
          <DraggableProductCard 
            key={product.id}
            product={product}
            selected={isSelected(product)}
            onToggle={() => toggleProduct(product)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
      {renderSection("Desks", desks)}
      {renderSection("Chairs", chairs)}
      {renderSection("Accessories", accessories)}
    </div>
  );
}
