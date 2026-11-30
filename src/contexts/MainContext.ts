import { createContext } from "react";
import type { Data } from "../hooks/fetchData";

export interface IteminCart {
    name: string;
    quantity: number;
    price: number;
    thumbnail: string;
}

// export type IteminCart = Record<string, number>;


interface TypeContext {
    data: Data[];
    itemsinCart: IteminCart[];
    setItemsinCart: React.Dispatch<React.SetStateAction<IteminCart[]>>;
    handleAdd: (item: Data) => void;
    handleSubtract: (item: Data) => void;
    removeItemFromCart: (name: string) => void;
    getQuantity: (name: string) => number;
    confirmed: boolean;
    setConfirmed: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MainContext = createContext<TypeContext | null>(null)

