import type { IteminCart } from "../../../contexts/MainContext";
import { itemTotal } from "../../../functions/checkout";

export function ConfirmedItem({name, quantity, price, thumbnail}: IteminCart) {
    const total = itemTotal(price, quantity)
    
    return(
        <article className="py-6 flex flex-row justify-between items-center">
            <header className="flex flex-row gap-4">
                <img
                    className="w-fit h-12 rounded-lg"
                    src={thumbnail} alt="" 
                />
                <div className="flex flex-col justify-between">
                    <h3 className="text-[0.9rem] font-SemiBold text-Rose-900">{name}</h3>
                    <p className="flex flex-row items-center gap-4">
                        <span className="sr-only">Quantity</span>
                        <span className="text-[0.9rem] font-SemiBold text-Red">{quantity}x</span>
                        <span className="text-[0.9rem] font-Regular text-Rose-300">@ ${price.toFixed(2)}</span>
                        <span className="sr-only">each</span>
                    </p>
                </div>
            </header>
            <p>
                <span className="sr-only">total item price</span>
                <span className="text-[0.9rem] font-SemiBold text-Rose-900">${total.toFixed(2)}</span>
            </p>
        </article>
    )
}