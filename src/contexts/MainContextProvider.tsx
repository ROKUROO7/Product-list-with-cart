import { MainContext, type IteminCart } from "./MainContext"
import { useFetchData, type Data } from "../hooks/fetchData";
import { useState } from "react";
// import { CartItem } from "../components/Cart/CartItem";

interface Child {
    children: React.ReactNode;
}

export function MainContextProvider({children}: Child) {
    const data = useFetchData()
    const [itemsinCart, setItemsinCart] = useState<IteminCart[]>([])
    const [confirmed, setConfirmed] = useState(false)


    const handleAdd = (item: Data): void => {
        setItemsinCart(
          (prev) => {
                let exist = false;

                for(const cartItem of prev) {
                    if(cartItem.name === item.name) {
                        exist = true;
                        break;
                    }
                }
                
                if(exist) {
                    return prev.map((cartItem) => {
                        if(cartItem.name === item.name) {
                            return {...cartItem, quantity: cartItem.quantity  + 1}
                        } else {
                            return cartItem
                        }
                    })
                } else {
                    const cartObject : IteminCart = {
                        name: item.name,
                        quantity: 1,
                        price: item.price,
                        thumbnail: item.image.thumbnail
                    }
                    return [...prev, cartObject]
                }   
            }
        )
    }

    const handleSubtract = (item: Data): void => {
        setItemsinCart(
            (prev) => {
                return prev.map((cartItem) => {
                    if(cartItem.name === item.name) {
                        return {
                            ...cartItem, quantity: cartItem.quantity - 1
                        }
                    } else {
                        return cartItem
                    }
                }).filter((CartItem) => CartItem.quantity > 0)
            }
        )
    }

    const removeItemFromCart = (name: string) => {
        setItemsinCart(
            (prevItems) => prevItems.filter(
                (cartItem) => cartItem.name != name
            )
        )
    }

    const getQuantity = (name: string): number => {
        let quantity = 0;

        for(const cartItem of itemsinCart) {
            if(cartItem.name === name) {
                quantity = cartItem.quantity;
                break;
            }
        }

        return quantity;
    }

    return (
        <MainContext.Provider value={{data, itemsinCart, setItemsinCart, handleAdd, handleSubtract, removeItemFromCart, getQuantity, confirmed, setConfirmed}}>
            {children}
        </MainContext.Provider>
    )
}
