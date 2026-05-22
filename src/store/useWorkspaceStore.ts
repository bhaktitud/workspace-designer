import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product, PlacedProduct, WorkspaceState } from "../types/workspace";

const getDefaultPosition = (category: string, name: string): [number, number, number] => {
  if (category === "desk") return [0, 0, 0]; 
  if (category === "chair") return [0, 0, 0.8]; 
  if (category === "accessory") {
    if (name.includes("Monitor")) return [0, 0.75, -0.2]; // Top of desk
    if (name.includes("Plant")) return [0.7, 0.75, 0]; // Right side of desk
    return [-0.7, 0.75, 0]; 
  }
  return [0, 0, 0];
};

const getDefaultRotation = (): [number, number, number] => [0, 0, 0];

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      selectedDesk: null,
      selectedChair: null,
      selectedAccessories: [],
      activeItemId: null,

      setDesk: (product) => set((state) => {
        const position = state.selectedDesk?.position || getDefaultPosition("desk", product.name);
        const rotation = state.selectedDesk?.rotation || getDefaultRotation();
        const newDesk = { ...product, position, rotation };
        return {
          selectedDesk: newDesk,
          activeItemId: product.id,
          totalPrice: calculateTotal(newDesk, state.selectedChair, state.selectedAccessories)
        };
      }),

      setChair: (product) => set((state) => {
        const position = state.selectedChair?.position || getDefaultPosition("chair", product.name);
        const rotation = state.selectedChair?.rotation || getDefaultRotation();
        const newChair = { ...product, position, rotation };
        return {
          selectedChair: newChair,
          activeItemId: product.id,
          totalPrice: calculateTotal(state.selectedDesk, newChair, state.selectedAccessories)
        };
      }),

      addAccessory: (product) => set((state) => {
        if (state.selectedAccessories.find(a => a.id === product.id)) return state;
        const newAccessories = [...state.selectedAccessories, { 
          ...product, 
          position: getDefaultPosition("accessory", product.name),
          rotation: getDefaultRotation()
        }];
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

      updateItemRotation: (id, rotation) => set((state) => {
        let updatedDesk = state.selectedDesk;
        let updatedChair = state.selectedChair;
        let updatedAccessories = state.selectedAccessories;

        if (state.selectedDesk?.id === id) {
          updatedDesk = { ...state.selectedDesk, rotation };
        } else if (state.selectedChair?.id === id) {
          updatedChair = { ...state.selectedChair, rotation };
        } else {
          updatedAccessories = state.selectedAccessories.map(a => a.id === id ? { ...a, rotation } : a);
        }

        return {
          selectedDesk: updatedDesk,
          selectedChair: updatedChair,
          selectedAccessories: updatedAccessories
        };
      }),

      setActiveItem: (id) => set({ activeItemId: id }),

      bringToFront: (id) => set((state) => {
        // Obsolete in 3D, keeping for interface compatibility
        return {};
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
      name: 'workspace-3d-storage', // New storage key to prevent crashes from 2D state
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
