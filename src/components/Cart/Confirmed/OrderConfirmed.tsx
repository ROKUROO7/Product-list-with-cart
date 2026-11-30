import { useMainContext } from "../../../contexts/useMainContext";
import { checkoutTotal } from "../../../functions/checkout";
import { ConfirmedItem } from "./ConfirmedItem";
import { Button, Dialog, Heading, Modal, ModalOverlay } from "react-aria-components";

export function OrderConfirmed({isOpen}: Record<string, boolean>) {
    const { itemsinCart, setItemsinCart, setConfirmed } = useMainContext()
    const orderTotal = checkoutTotal(itemsinCart)

    
    return(
        <ModalOverlay 
            isOpen={isOpen}
            className="fixed top-0 left-0 w-dvw h-dvh bg-[hsla(0,0%,50%,0.5)]"
        >
            <Modal>
                <Dialog
                    role="alertdialog" 
                    className="fixed bottom-0 left-0 w-full p-6 flex flex-col gap-6 bg-Rose-50 rounded-t-lg overflow-auto sm:w-125 sm:h-fit sm:rounded-lg sm:left-1/2 sm:-translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2"
                >
                    {({close}) => (
                    <>
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 32.121L13.5 24.6195L15.6195 22.5L21 27.879L32.3775 16.5L34.5 18.6225L21 32.121Z" fill="#1EA575"/><path d="M24 3C19.8466 3 15.7865 4.23163 12.333 6.53914C8.8796 8.84665 6.18798 12.1264 4.59854 15.9636C3.0091 19.8009 2.59323 24.0233 3.40352 28.0969C4.21381 32.1705 6.21386 35.9123 9.15077 38.8492C12.0877 41.7861 15.8295 43.7862 19.9031 44.5965C23.9767 45.4068 28.1991 44.9909 32.0364 43.4015C35.8736 41.812 39.1534 39.1204 41.4609 35.667C43.7684 32.2135 45 28.1534 45 24C45 18.4305 42.7875 13.089 38.8493 9.15076C34.911 5.21249 29.5696 3 24 3ZM24 42C20.4399 42 16.9598 40.9443 13.9997 38.9665C11.0397 36.9886 8.73256 34.1774 7.37018 30.8883C6.0078 27.5992 5.65134 23.98 6.34587 20.4884C7.04041 16.9967 8.75474 13.7894 11.2721 11.2721C13.7894 8.75473 16.9967 7.0404 20.4884 6.34587C23.98 5.65133 27.5992 6.00779 30.8883 7.37017C34.1774 8.73255 36.9886 11.0397 38.9665 13.9997C40.9443 16.9598 42 20.4399 42 24C42 28.7739 40.1036 33.3523 36.7279 36.7279C33.3523 40.1036 28.7739 42 24 42Z" fill="#1EA575"/>
                        </svg>
                        <div>
                            <Heading slot="title" className="text-[2.5rem] leading-12 font-Bold text-Rose-900">Order Confirmed</Heading>
                            <p className="text-[1rem] font-Regular text-Rose-400">We hope you enjoy your food!</p>
                        </div>
                        <ul className="h-72.5 divide-y divide-Rose-300 rounded-lg bg-Rose-100 overflow-auto supports-[scrollbar-gutter:stable]:scrollbar-gutter-both supports-[scrollbar-gutter:stable]:[scrollbar-color:#475569_transparent] supports-[scrollbar-gutter:stable]:px-4 not-supports-[scrollbar-gutter:stable]:px-6">
                            {
                                itemsinCart.map((item) => 
                                    <li key={item.name}>
                                        <ConfirmedItem name={item.name} quantity={item.quantity} price={item.price} thumbnail={item.thumbnail}/>
                                    </li>
                                )
                            }
                        </ul>
                        <p className="flex flex-row justify-between items-center">
                            <strong className="text-[0.9rem] font-Regular text-Rose-900">Order Total</strong>
                            <strong className="text-[1.5rem] font-Bold text-Rose-900">${orderTotal.toFixed(2)}</strong>
                        </p>
                        <Button 
                            className="w-full py-4 text-[1rem] font-SemiBold text-Rose-50 bg-Red rounded-4xl hover:bg-red-800 focus:bg-red-800"
                            onPress={() => {
                                document.body.style.overflow = "";
                                setConfirmed(false);
                                setItemsinCart([]);
                                close();
                            }}
                        >
                            Start New Order
                        </Button>
                    </>
                    )}
                </Dialog>
            </Modal>
        </ModalOverlay>
    )
}