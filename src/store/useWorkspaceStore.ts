import { create } from "zustand";
import { Product, WorkspaceState } from "../types/workspace";

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  selectedDesk: null,
  selectedChair: null,
  selectedAccessories: [],

  setDesk: (desk: Product) => set((state) => ({ 
    selectedDesk: desk,
    totalPrice: calculateTotal(desk, state.selectedChair, state.selectedAccessories)
  })),

  setChair: (chair: Product) => set((state) => ({ 
    selectedChair: chair,
    totalPrice: calculateTotal(state.selectedDesk, chair, state.selectedAccessories)
  })),

  addAccessory: (accessory: Product) => set((state) => {
    // Prevent adding the exact same accessory twice, or allow it?
    // For simplicity, let's allow unique accessories based on ID. 
    // If we want multiple of the same, we'd need instance IDs. Let's just do simple toggling for now or unique IDs.
    if (state.selectedAccessories.find(a => a.id === accessory.id)) return state;
    
    const newAccessories = [...state.selectedAccessories, accessory];
    return {
      selectedAccessories: newAccessories,
      totalPrice: calculateTotal(state.selectedDesk, state.selectedChair, newAccessories)
    };
  }),

  removeAccessory: (accessoryId: string) => set((state) => {
    const newAccessories = state.selectedAccessories.filter(a => a.id !== accessoryId);
    return {
      selectedAccessories: newAccessories,
      totalPrice: calculateTotal(state.selectedDesk, state.selectedChair, newAccessories)
    };
  }),

  totalPrice: 0,
}));

function calculateTotal(
  desk: Product | null, 
  chair: Product | null, 
  accessories: Product[]
): number {
  let total = 0;
  if (desk) total += desk.price;
  if (chair) total += chair.price;
  accessories.forEach(a => total += a.price);
  return total;
}
