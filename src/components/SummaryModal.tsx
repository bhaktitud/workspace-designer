"use client";

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { ShoppingCart, Trash2 } from "lucide-react";

export function SummaryModal() {
  const { selectedDesk, selectedChair, selectedAccessories, totalPrice, clearCanvas } = useWorkspaceStore();
  
  const allItems = [
    ...(selectedDesk ? [selectedDesk] : []),
    ...(selectedChair ? [selectedChair] : []),
    ...selectedAccessories
  ];

  if (allItems.length === 0) return null;

  return (
    <div className="absolute top-6 right-6 bg-white p-5 rounded-2xl shadow-2xl border border-gray-100 w-80 z-20">
      <div className="flex items-center justify-between mb-4 pb-4 border-b">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Your Setup</h2>
        </div>
        <button 
          onClick={clearCanvas}
          className="text-gray-400 hover:text-red-500 transition-colors p-1"
          title="Clear Canvas"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-2">
        {allItems.map(item => (
          <div key={item.id} className="flex justify-between text-sm">
            <span className="text-gray-600">{item.name}</span>
            <span className="font-medium text-gray-900">${item.price}/mo</span>
          </div>
        ))}
      </div>
      
      <div className="pt-4 border-t border-gray-100 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-500 font-medium">Total Rent</span>
          <span className="text-2xl font-bold text-gray-900">${totalPrice}<span className="text-sm text-gray-500 font-normal">/mo</span></span>
        </div>
      </div>
      
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-blue-200">
        Rent This Workspace
      </button>
    </div>
  );
}
