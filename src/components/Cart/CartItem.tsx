import type { IteminCart } from "../../contexts/MainContext";
import { useMainContext } from "../../contexts/useMainContext";
import { itemTotal } from "../../functions/checkout";

type CartItemType = Omit<IteminCart, "thumbnail">


export function CartItem({name, quantity, price}: CartItemType) {
    const total = itemTotal(price, quantity)
    const { removeItemFromCart } = useMainContext()
    const remove = () => removeItemFromCart(name)

    return(
        <article className="flex flex-row justify-between items-center py-4">
            <div>
                <h3 className="text-[0.9rem] font-SemiBold text-Rose-900">{name}</h3>
                <div className="flex flex-row gap-4">
                    <p className="relative">
                        <span className="sr-only">Quantity</span>
                        <span className="text-[0.9rem] font-SemiBold text-Red">{quantity}x</span>
                    </p>
                    <p className="relative flex flex-row gap-2">
                        <span className="text-[0.9rem] font-SemiBold text-Rose-300">@ {price.toFixed(2)}</span>
                        <span className="sr-only">$ each.</span>
                        <span className="sr-only">Item total</span>
                        <strong className="text-[0.9rem] font-SemiBold text-Rose-500">$ {total.toFixed(2)}</strong>
                    </p>
                </div>
            </div>
            <button aria-label="remove item"
                className="outline-2 rounded-[100%] p-[0.15rem] text-Rose-300 outline-Rose-300 hover:outline-Rose-900 hover:text-Rose-900 focus:outline-Rose-900 focus:text-Rose-900"
                onClick={ remove }
            >
                <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="currentColor" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg>
            </button>
        </article>
    )
}