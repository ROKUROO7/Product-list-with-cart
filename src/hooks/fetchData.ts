import { useEffect, useState } from "react";

export interface Data {
   "image": {
        "thumbnail": string;
        "mobile": string;
        "tablet": string;
        "desktop": string;
    },
    "name": string;
    "category": string;
    "price": number;
}

function validData(data: unknown): data is Data {
    return(
        data != null && typeof data === 'object' &&
        'image' in data && data.image != null && typeof data.image === 'object' &&
        'thumbnail' in data.image && typeof data.image.thumbnail === 'string' &&
        'mobile' in data.image && typeof data.image.mobile === 'string' &&
        'tablet' in data.image && typeof data.image.tablet === 'string' &&
        'desktop' in data.image && typeof data.image.desktop === 'string' &&
        'name' in data && typeof data.name === 'string' &&
        'category' in data && typeof data.category === 'string' &&
        'price' in data && typeof data.price === 'number'
    )
}

function validDataArray(data: unknown[]): data is Data[] {
    return(
        Array.isArray(data) && data.every(validData)
    )
}

export function useFetchData() {
    const [data, setData] = useState<Data[]>([])

    useEffect(
        () => {
            (async () => {
                try{
                    const response = await fetch(`${import.meta.env.BASE_URL}/data.json`)
                    if(!response.ok) throw new Error(`Error ${response.status}`)

                    const recivedData = await response.json()

                    if(!validDataArray(recivedData)) throw new Error("invalid data")
                    
                    setData(recivedData)
                }catch(err) {
                    if(err instanceof Error) {
                        console.log(err)
                    }
                } 
            })(); //IIFE
        }, []
    )
    return data;
}