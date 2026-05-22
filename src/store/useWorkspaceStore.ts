import { create } from "zustand";
import { persist } from "zustand/middleware";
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

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      selectedDesk: null,
      selectedChair: null,
      selectedAccessories: [],
      activeItemId: null,

      setDesk: (product) => set((state) => {
        const position = state.selectedDesk?.position || getDefaultPosition("desk", product.name);
        const newDesk = { ...product, position };
        return {
          selectedDesk: newDesk,
          activeItemId: product.id,
          totalPrice: calculateTotal(newDesk, state.selectedChair, state.selectedAccessories)
        };
      }),

      setChair: (product) => set((state) => {
        const position = state.selectedChair?.position || getDefaultPosition("chair", product.name);
        const newChair = { ...product, position };
        return {
          selectedChair: newChair,
          activeItemId: product.id,
          totalPrice: calculateTotal(state.selectedDesk, newChair, state.selectedAccessories)
        };
      }),

      addAccessory: (product) => set((state) => {
        if (state.selectedAccessories.find(a => a.id === product.id)) return state;
        const newAccessories = [...state.selectedAccessories, { ...product, position: getDefaultPosition("accessory", product.name) }];
        return {
          selectedAccessories: newAccessories,
          activeItemId: product.id,
          totalPrice: calculateTotal(state.selectedDesk, state.selectedChair, newAccessories)
        };
      }),

      removeAccessory: (accessoryId) => set((state) => {
        const newAccessories = state.selectedAccessories.filter(a => a.id !== accessoryId);
        return {
          selectedAccessories: newAccessories,
          activeItemId: state.activeItemId === accessoryId ? null : state.activeItemId,
          totalPrice: calculateTotal(state.selectedDesk, state.selectedChair, newAccessories)
        };
      }),

      removeItem: (id) => set((state) => {
        let newDesk = state.selectedDesk;
        let newChair = state.selectedChair;
        let newAccessories = state.selectedAccessories;

        if (state.selectedDesk?.id === id) newDesk = null;
        else if (state.selectedChair?.id === id) newChair = null;
        else newAccessories = state.selectedAccessories.filter(a => a.id !== id);

        return {
          selectedDesk: newDesk,
          selectedChair: newChair,
          selectedAccessories: newAccessories,
          activeItemId: state.activeItemId === id ? null : state.activeItemId,
          totalPrice: calculateTotal(newDesk, newChair, newAccessories)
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

      setActiveItem: (id) => set({ activeItemId: id }),

      bringToFront: (id) => set((state) => {
        let maxLayer = 0;
        if (state.selectedDesk) maxLayer = Math.max(maxLayer, state.selectedDesk.layerIndex);
        if (state.selectedChair) maxLayer = Math.max(maxLayer, state.selectedChair.layerIndex);
        state.selectedAccessories.forEach(a => maxLayer = Math.max(maxLayer, a.layerIndex));

        const newLayerIndex = maxLayer + 1;
        let newDesk = state.selectedDesk;
        let newChair = state.selectedChair;
        let newAccessories = state.selectedAccessories;

        if (state.selectedDesk?.id === id) {
          newDesk = { ...state.selectedDesk, layerIndex: newLayerIndex };
        } else if (state.selectedChair?.id === id) {
          newChair = { ...state.selectedChair, layerIndex: newLayerIndex };
        } else {
          newAccessories = state.selectedAccessories.map(a => 
            a.id === id ? { ...a, layerIndex: newLayerIndex } : a
          );
        }

        return {
          selectedDesk: newDesk,
          selectedChair: newChair,
          selectedAccessories: newAccessories
        };
      }),

      clearCanvas: () => set({
        selectedDesk: null,
        selectedChair: null,
        selectedAccessories: [],
        activeItemId: null,
        totalPrice: 0
      }),

      totalPrice: 0,
    }),
    {
      name: 'workspace-storage', // name of the item in the storage (must be unique)
    }
  )
);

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
