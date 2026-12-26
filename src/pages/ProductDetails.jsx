import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
const API_URL =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

fetch(`${API_URL}/products/${id}`)            .then((res) => res.json())
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="text-center py-20">
                Chargement...
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20">
                Produit introuvable.
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto py-10 px-4">

            {product.is_video ? (
                <video
                    src={product.image_url}
                    controls
                    className="w-full rounded-xl"
                />
            ) : (
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full rounded-xl"
                />
            )}

            <h1 className="text-3xl font-bold mt-6">
                {product.name}
            </h1>

            <p className="text-2xl text-[#D4AF37] font-bold mt-4">
                {product.price} FCFA
            </p>

            <p className="mt-6 text-gray-700">
                {product.description}
            </p>

        </div>
    );
}