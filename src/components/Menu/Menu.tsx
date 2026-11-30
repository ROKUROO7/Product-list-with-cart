import { useMainContext } from "../../contexts/useMainContext";
import { Item } from "./Item";


export function Menu() {
    const { data } = useMainContext()

    return(
        <article className="w-fit lg:col-span-3">
            <h1 className="pbe-6 text-fluid-Heading font-Bold text-Rose-900">
                Desserts
            </h1>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
                data.map((item) => <li key={item.name}><Item item={item}/></li>)
            }
            </ul>
        </article>
        
    )
}