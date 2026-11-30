import { useMainContext } from "../../contexts/useMainContext"
import { OrderConfirmed } from "./Confirmed/OrderConfirmed"
import { CartCheckout } from "./CartCheckout"
import { CartEmpty } from "./CartEmpty"

export function Cart() {
    const { itemsinCart } = useMainContext()

    const cartEmpty = (itemsinCart.length) ? false : true
    const { confirmed } = useMainContext();

    let totalQty = 0;
    itemsinCart.map((cartItem) => totalQty += cartItem.quantity )

    return(
        <>
        <section className="h-fit py-6 bg-Rose-50 rounded-lg lg:col-span-2 lg:w-150 ">
            <h2 className="mx-6 text-fluid-Heading-2 font-Bold text-Red">Your Cart ({totalQty})</h2>
            {cartEmpty ? <CartEmpty /> : <CartCheckout />}
        </section>
        {
            confirmed ? <OrderConfirmed isOpen={confirmed}/> : null
        }
        </>
    )
}