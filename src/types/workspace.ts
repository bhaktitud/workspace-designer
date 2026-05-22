export type ProductCategory = "desk" | "chair" | "accessory";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  layerIndex: number; // To determine rendering order (e.g., chair in front of desk)
}

export interface PlacedProduct extends Product {
  position: { x: number; y: number };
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
  updateItemPosition: (id: string, position: { x: number; y: number }) => void;
  setActiveItem: (id: string | null) => void;
  bringToFront: (id: string) => void;
  clearCanvas: () => void;
  
  totalPrice: number;
}
