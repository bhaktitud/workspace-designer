export type ProductCategory = "desk" | "chair" | "accessory";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  layerIndex: number; // To determine rendering order (e.g. desk=10, chair=20, monitor=30)
}

export interface WorkspaceState {
  selectedDesk: Product | null;
  selectedChair: Product | null;
  selectedAccessories: Product[];
  
  setDesk: (desk: Product) => void;
  setChair: (chair: Product) => void;
  addAccessory: (accessory: Product) => void;
  removeAccessory: (accessoryId: string) => void;
  
  totalPrice: number;
}
