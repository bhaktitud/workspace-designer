import { create } from "zustand";
import { Product, PlacedProduct, WorkspaceState } from "../types/workspace";

const getDefaultPosition = (category: string, name: string) => {
  // Default positions relative to the center of the canvas
  if (category === "desk") return { x: 0, y: 100 };
  if (category === "chair") return { x: 0, y: 250 };
  if (category === "accessory") {
    if (name.includes("Monitor")) return { x: 0, y: -80 };
    if (name.includes("Plant")) return { x: 250, y: 0 };
    return { x: -200, y: 0 };
  }
  return { x: 0, y: 0 };
};

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  selectedDesk: null,
  selectedChair: null,
  selectedAccessories: [],

  setDesk: (product) => set((state) => {
    // Keep position if replacing desk, otherwise use default
    const position = state.selectedDesk?.position || getDefaultPosition("desk", product.name);
    const newDesk = { ...product, position };
    return {
      selectedDesk: newDesk,
      totalPrice: calculateTotal(newDesk, state.selectedChair, state.selectedAccessories)
    };
  }),

  setChair: (product) => set((state) => {
    const position = state.selectedChair?.position || getDefaultPosition("chair", product.name);
    const newChair = { ...product, position };
    return {
      selectedChair: newChair,
      totalPrice: calculateTotal(state.selectedDesk, newChair, state.selectedAccessories)
    };
  }),

  addAccessory: (product) => set((state) => {
    if (state.selectedAccessories.find(a => a.id === product.id)) return state;
    const newAccessories = [...state.selectedAccessories, { ...product, position: getDefaultPosition("accessory", product.name) }];
    return {
      selectedAccessories: newAccessories,
      totalPrice: calculateTotal(state.selectedDesk, state.selectedChair, newAccessories)
    };
  }),

  removeAccessory: (accessoryId) => set((state) => {
    const newAccessories = state.selectedAccessories.filter(a => a.id !== accessoryId);
    return {
      selectedAccessories: newAccessories,
      totalPrice: calculateTotal(state.selectedDesk, state.selectedChair, newAccessories)
    };
  }),

  updateItemPosition: (id, position) => set((state) => {
    let updatedDesk = state.selectedDesk;
    let updatedChair = state.selectedChair;
    let updatedAccessories = state.selectedAccessories;

    if (state.selectedDesk?.id === id) {
      updatedDesk = { ...state.selectedDesk, position };
    } else if (state.selectedChair?.id === id) {
      updatedChair = { ...state.selectedChair, position };
    } else {
      updatedAccessories = state.selectedAccessories.map(a => a.id === id ? { ...a, position } : a);
    }

    return {
      selectedDesk: updatedDesk,
      selectedChair: updatedChair,
      selectedAccessories: updatedAccessories
    };
  }),

  totalPrice: 0,
}));

function calculateTotal(
  desk: PlacedProduct | null, 
  chair: PlacedProduct | null, 
  accessories: PlacedProduct[]
): number {
  let total = 0;
  if (desk) total += desk.price;
  if (chair) total += chair.price;
  accessories.forEach(a => total += a.price);
  return total;
}
