import { Product } from "../types/workspace";

export const PRODUCTS: Product[] = [
  {
    id: "desk-1",
    name: "Classic Wood Desk",
    category: "desk",
    price: 45,
    imageUrl: "/images/desk.png",
    layerIndex: 10,
  },
  {
    id: "desk-2",
    name: "Standing Desk",
    category: "desk",
    price: 65,
    imageUrl: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=800&bg=white",
    layerIndex: 10,
  },
  {
    id: "chair-1",
    name: "Ergo Pro Chair",
    category: "chair",
    price: 25,
    imageUrl: "/images/chair.png",
    layerIndex: 20,
  },
  {
    id: "chair-2",
    name: "Basic Office Chair",
    category: "chair",
    price: 15,
    imageUrl: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800&bg=white",
    layerIndex: 20,
  },
  {
    id: "acc-1",
    name: "Dual Monitor Setup",
    category: "accessory",
    price: 35,
    imageUrl: "/images/monitor.png",
    layerIndex: 30,
  },
  {
    id: "acc-2",
    name: "Monstera Plant",
    category: "accessory",
    price: 10,
    imageUrl: "/images/plant.png",
    layerIndex: 30,
  }
];
