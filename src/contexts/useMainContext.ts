import { use } from "react";
import { MainContext } from "./MainContext";

export function useMainContext() {
    const context = use(MainContext);
    if(!context) throw new Error('must be used within MainContext')
    return context
}