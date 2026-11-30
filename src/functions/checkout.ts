import type { IteminCart } from "../contexts/MainContext"

export function itemTotal(price: number, quanatity: number) {
    return price * quanatity
}

function orderTotal(args: number[]) {
    return args.reduce((prev, cur) =>  prev + cur , 0)
}

export function checkoutTotal(cartItems: IteminCart[]) {
    let itemsPrice = []

    for(let item of cartItems) {
        const qty = item.quantity
        const price = item.price

        const total = itemTotal(price, qty)
        itemsPrice.push(total)
    }
    const total = orderTotal(itemsPrice)
    return total
}