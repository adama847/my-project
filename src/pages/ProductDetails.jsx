
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    ArrowLeft,
    Store,
    ShieldCheck,
    Package,
    Copy,
    Check,
    Image as ImageIcon,
    Sparkles,
    Loader2,
    AlertCircle
} from "lucide-react";
import img from "../assets/img/Evahh.jpeg";

export default function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [copied, setCopied] = useState(false);

    const API_URL =
        import.meta.env.VITE_API_URL ||
        "http://127.0.0.1:8000/api";

    const secureUrl = (url) => {
        if (!url) return "";

        const isLocal =
            window.location.hostname === "localhost" ||
            window.location.hostname === "127.0.0.1";

        return isLocal ? url : url.replace("http://", "https://");
    };

    const categories = {
        bracelet: "Fétiches & Bracelets",
        bestseller: "Best Seller",
        perruque: "Perruques",
        montre: "Montres",
        peigne: "Peignes & Accessoires capillaires"
    };

    useEffect(() => {
        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError(false);

                const res = await fetch(
                    `${API_URL}/products/${id}`,
                    { signal: controller.signal }
                );

                if (!res.ok) {
                    throw new Error("Produit introuvable");
                }

                const data = await res.json();
                setProduct(data);

            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error(err);
                    setError(true);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProduct();

        return () => controller.abort();
    }, [id]);

    const copyReference = async () => {
        try {
            await navigator.clipboard.writeText(String(product.id));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Impossible de copier la référence", err);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#f0eeee] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 animate-spin text-[#D4AF37]" />
                <p className="text-gray-500 font-medium">
                    Chargement de la fiche produit...
                </p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-[#f0eeee] flex flex-col items-center justify-center px-5 text-center">
                <AlertCircle className="w-16 h-16 text-[#D4AF37] mb-5" />

                <h1 className="text-2xl font-bold text-black">
                    Produit introuvable
                </h1>

                <p className="text-gray-500 mt-3">
                    Ce produit n'est pas disponible ou une erreur est survenue.
                </p>

                <Link
                    to="/home"
                    className="mt-7 bg-black text-[#D4AF37] px-7 py-3 rounded-xl font-bold"
                >
                    Retour à EvahStore
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f0eeee] text-gray-900">

            {/* HEADER */}
            <header className="bg-black border-b border-[#D4AF37]/30 shadow-lg">
                <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex justify-between items-center">

                    <Link to="/home" className="flex items-center gap-3">
                          <img
                            src={img}
                            alt="Logo"
                            className="w-10 h-10 shadow-2xl rounded-full"
                        />

                        <h1 className="sm:text-2xl font-extralight text-[#D4AF37] shadow-2xl text-4xl tracking-widest">
                            EvahStore
                        </h1>
                    </Link>

                    <Link
                        to="/home"
                        className="flex items-center gap-2 text-white hover:text-[#D4AF37] transition"
                    >
                        <ArrowLeft size={19} />
                        <span className="hidden sm:block">
                            Boutique
                        </span>
                    </Link>

                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">

                {/* BREADCRUMB */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-7">
                    <Link to="/home" className="hover:text-[#D4AF37]">
                        Accueil
                    </Link>
                    <span>/</span>
                    <span className="text-black font-semibold">
                        Fiche produit
                    </span>
                </div>

                {/* ORDER NOTICE */}
                <div className="bg-black text-white rounded-2xl p-5 md:p-6 mb-8 flex items-center gap-4 shadow-lg">

                    <div className="bg-[#D4AF37]/15 p-3 rounded-xl">
                        <Package className="text-[#D4AF37] w-7 h-7" />
                    </div>

                    <div>
                        <h2 className="font-bold text-lg text-[#D4AF37]">
                            Produit demandé par un client
                        </h2>

                        <p className="text-gray-300 text-sm mt-1">
                            Consultez les informations de l'article sélectionné.
                        </p>
                    </div>

                </div>

                {/* PRODUCT CARD */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">

                    {/* IMAGE */}
                    <div className="bg-white rounded-3xl p-3 md:p-5 shadow-xl border border-gray-100">

                        <div className="relative overflow-hidden rounded-2xl bg-[#f8f7f4]">

                            <div className="absolute top-4 left-4 z-10 bg-black text-[#D4AF37] px-4 py-2 rounded-full text-xs font-bold tracking-wider flex items-center gap-2">
                                <Sparkles size={14} />
                                EVAHSTORE
                            </div>

                            {product.is_video ? (
                                <video
                                    src={secureUrl(product.image_url)}
                                    controls
                                    playsInline
                                    className="w-full h-[350px] md:h-[500px] object-contain"
                                />
                            ) : product.image_url ? (
                                <img
                                    src={secureUrl(product.image_url)}
                                    alt={product.name}
                                    className="w-full h-[350px] md:h-[500px] object-contain"
                                />
                            ) : (
                                <div className="h-[350px] md:h-[500px] flex flex-col items-center justify-center text-gray-400">
                                    <ImageIcon size={55} />
                                    <p className="mt-3">Image non disponible</p>
                                </div>
                            )}

                        </div>

                        <p className="text-center text-gray-400 text-xs mt-4">
                            Visuel du produit sélectionné
                        </p>

                    </div>

                    {/* INFORMATION */}
                    <div className="flex flex-col">

                        <div className="flex items-center gap-2 mb-5">
                            <span className="w-8 h-[2px] bg-[#D4AF37]" />
                            <span className="uppercase text-xs font-bold tracking-[0.2em] text-[#A98722]">
                                Fiche de consultation
                            </span>
                        </div>

                        <span className="text-xs font-semibold bg-[#D4AF37]/15 text-[#92720F] px-4 py-2 rounded-full w-fit">
                            {categories[product.category] || "Collection EvahStore"}
                        </span>

                        <h1 className="text-3xl md:text-4xl font-extrabold text-black mt-5 leading-tight">
                            {product.name}
                        </h1>

                        <div className="mt-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">

                            <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">
                                Prix du produit
                            </p>

                            <p className="text-3xl md:text-4xl font-black text-[#B18B18] mt-3">
                                {Number(product.price).toLocaleString("fr-FR")} FCFA
                            </p>

                        </div>

                        {/* DESCRIPTION */}
                        <div className="mt-7">
                            <h3 className="font-bold text-black text-lg">
                                Description
                            </h3>

                            <p className="text-gray-600 leading-7 mt-3">
                                {product.description || "Aucune description disponible pour ce produit."}
                            </p>
                        </div>

                        {/* REFERENCE */}
                        <div className="mt-8 bg-white rounded-2xl p-5 border border-gray-100">

                            <div className="flex justify-between items-center gap-3">

                                <div>
                                    <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">
                                        Référence produit
                                    </p>

                                    <p className="text-black font-bold text-xl mt-2">
                                        #EV-{product.id}
                                    </p>
                                </div>

                                <button
                                    onClick={copyReference}
                                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#f0eeee] hover:bg-[#D4AF37]/20 transition text-sm font-semibold"
                                >
                                    {copied ? <Check size={17} /> : <Copy size={17} />}
                                    {copied ? "Copié" : "Copier"}
                                </button>

                            </div>

                        </div>

                        {/* INFORMATION VENDEUR */}
                        <div className="mt-7 flex items-start gap-3 bg-[#D4AF37]/10 p-5 rounded-2xl border border-[#D4AF37]/20">

                            <ShieldCheck className="text-[#A98722] shrink-0" size={24} />

                            <div>
                                <h4 className="font-bold text-black">
                                    Vérification de la commande
                                </h4>

                                <p className="text-sm text-gray-600 mt-1 leading-6">
                                    Vérifiez que cet article correspond bien à la demande reçue sur WhatsApp avant de confirmer la commande avec le client.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* FOOTER */}
                <footer className="mt-16 border-t border-gray-300 pt-8 text-center">

<div className="flex justify-center items-center gap-3">
                        <img
                            src={img}
                            alt="Logo"
                            className="w-10 h-10 rounded-full"
                        />

                        <h1 className="sm:text-2xl font-extralight text-[#D4AF37] text-4xl tracking-widest">
                            EvahStore
                        </h1>
                    </div>

                    <p className="text-gray-500 text-sm mt-3">
                        L'élégance dans chaque détail.
                    </p>

                    <p className="text-gray-400 text-xs mt-5">
                        © 2026 EvahStore. Tous droits réservés.
                    </p>

                </footer>

            </main>
        </div>
    );
}
