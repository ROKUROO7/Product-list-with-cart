import type { Data } from "../../hooks/fetchData";
import { useMainContext } from "../../contexts/useMainContext";

interface ItemData {
    item: Data;
}

export function Item({item}: ItemData) {
    const { handleAdd, handleSubtract, getQuantity } = useMainContext()
    const catagory = item.category;
    const name = item.name;
    const price = item.price;

    const imageDesktop = item.image.desktop;
    const imageMobile = item.image.mobile;
    const imageTablet = item.image.tablet;


    const add = () => handleAdd(item)
    const subtract = () => handleSubtract(item)
    const qty = getQuantity(name)


    const defaultBtn = <>
    <button className="w-42 md:w-41.5 flex flex-row items-center gap-2 ps-6 pe-6 pbs-2 pbe-2 bg-Rose-50 border rounded-3xl border-Rose-400"
        onClick={add}
    >
        <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><g fill="#C73B0F" clipPath="url(#a)"><path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/><path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M.333 0h20v20h-20z"/></clipPath></defs></svg>
        <span className="text-fluid-p font-SemiBold text-Rose-900">
            Add to Cart
        </span>
    </button>
    </>;

    const selectedBtn = <>
    <div role="group" aria-label="Item quantity"
        className="w-42 md:w-41.5 flex flex-row justify-between items-center ps-4 pe-4 pbs-2 pbe-2 bg-Red  rounded-3xl"
    >
        <button aria-label="Decrease quantity"
            className="w-4 h-4 p-0.5 flex justify-center items-center outline-2 rounded-[50%] text-Rose-50 outline-Rose-50 hover:bg-Rose-50 hover:text-Red focus:bg-Rose-50 focus:text-Red"
            onClick={subtract}
        >
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="12" height="3" fill="none" viewBox="0 0 10 2"><path fill="currentColor" d="M0 .375h10v1.25H0V.375Z"/></svg>
        </button>
        <span className="text-fluid-p font-SemiBold text-Rose-50">
            {qty}
        </span>
        <button aria-label="Increase quantity"
            className="w-4 h-4 p-0.5 flex justify-center items-center outline-2 rounded-[50%] text-Rose-50 outline-Rose-50 hover:bg-Rose-50 hover:text-Red focus:bg-Rose-50 focus:text-Red"
            onClick={add}
        >
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 10 10"><path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>
        </button>
    </div>
    </>;


    return(
        <article className="min-w-0 h-auto flex flex-col gap-8">
            <header className="relative rounded-lg">
                <picture className="contents">
                    <source srcSet={imageDesktop} media="(min-width: 64rem)" />
                    <source srcSet={imageTablet} media="(min-width: 26.5rem)"/>
                    <img className="w-full h-auto rounded-lg outline-2" style={{outlineColor: qty ? "hsl(14, 86%, 42%)" : "transparent"}}
                        src={imageMobile} alt={`${name} image`} 
                    />
                </picture>
                
                <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2">
                    {
                        (qty > 0) ? selectedBtn : defaultBtn
                    }
                </div>
            </header>
            <div className="flex flex-col gap-0.5">
                <p className="relative">
                    <span className="sr-only">
                        Item Category
                    </span>
                    <span className="text-fluid-Category font-Regular text-Rose-400">
                        {catagory}
                    </span>
                </p>
                <p className="relative">
                    <span className="sr-only">
                        Item Name
                    </span>
                    <span className="text-fluid-Product-names font-SemiBold text-red-950">
                        {name}
                    </span>
                </p>
                <p className="relative">
                    <span className="sr-only">
                        Item Price
                    </span>
                    <span className="text-fluid-Product-names font-SemiBold text-Red">
                        {price.toFixed(2)}
                    </span>
                </p>
            </div>
        </article>

    )
}