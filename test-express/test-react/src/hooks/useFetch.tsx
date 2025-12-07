import { useState, useEffect } from "react";

export const useFetch = <T, >(url: string)=> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        fetch(url)
            .then((res) => res.json())
            .then((data: T) => {
                setData(data);
            })
            .catch((err: Error) => {
                setError(err)
                console.log(err)
            })
            .finally(() => setLoading(false));
    }, [url])

    return { data, loading, error };
}