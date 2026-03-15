import { useEffect, useState } from "react";

export const useFetchPhotos = () => {
    const [images, setImages] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                setLoading(true);
                const res = await fetch("https://picsum.photos/v2/list?limit=30");
                const data = await res.json();
                setImages(data);
            } catch (err) {
                console.error("Error fetching images:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchImages();
    }, []);

    return { images, error, loading }
}