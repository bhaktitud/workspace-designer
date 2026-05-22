export type ProductCategory = "desk" | "chair" | "accessory";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  layerIndex: number; 
}

export interface PlacedProduct extends Product {
  position: [number, number, number]; // [x, y, z]
  rotation: [number, number, number]; // [x, y, z]
}

export interface WorkspaceState {
  selectedDesk: PlacedProduct | null;
  selectedChair: PlacedProduct | null;
  selectedAccessories: PlacedProduct[];
  activeItemId: string | null;

  setDesk: (product: Product) => void;
  setChair: (product: Product) => void;
  addAccessory: (product: Product) => void;
  removeAccessory: (id: string) => void;
  removeItem: (id: string) => void;
  updateItemPosition: (id: string, position: [number, number, number]) => void;
  updateItemRotation: (id: string, rotation: [number, number, number]) => void;
  setActiveItem: (id: string | null) => void;
  bringToFront: (id: string) => void;
  clearCanvas: () => void;
  
  totalPrice: number;
}
