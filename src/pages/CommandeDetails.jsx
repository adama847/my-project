
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingBag,
    Package,
    CalendarDays,
} from "lucide-react";

export default function CommandeDetails() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);

    const formatPrice = (price) =>
        Number(price).toLocaleString("fr-FR") + " FCFA";

    useEffect(() => {
        const savedOrder = localStorage.getItem(
            `evahstore_order_${id}`
        );

        if (savedOrder) {
            try {
                setOrder(JSON.parse(savedOrder));
            } catch (error) {
                console.error("Erreur de lecture de la commande", error);
            }
        }
    }, [id]);

    if (!order) {
        return (
            <div className="min-h-screen bg-[#f0eeee] flex flex-col items-center justify-center p-6 text-center">
                <Package size={60} className="text-[#D4AF37] mb-4" />

                <h1 className="text-2xl font-bold">
                    Commande introuvable
                </h1>

                <p className="text-gray-500 mt-2">
                    Cette commande n'existe pas dans ce navigateur.
                </p>

                <Link
                    to="/home"
                    className="mt-6 bg-black text-[#D4AF37] px-6 py-3 rounded-xl"
                >
                    Retour à la boutique
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f0eeee] text-black">

            {/* HEADER */}
            <header className="bg-black border-b border-[#D4AF37]/30">
                <div className="max-w-5xl mx-auto px-5 py-5 flex justify-between items-center">
                    <Link
                        to="/home"
                        className="text-[#D4AF37] text-2xl font-light tracking-widest"
                    >
                        EvahStore
                    </Link>

                    <span className="text-white text-sm">
                        Commande boutique
                    </span>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-10">

                {/* TITRE */}
                <div className="bg-black text-white rounded-2xl p-6 mb-8">
                    <div className="flex items-center gap-3">
                        <ShoppingBag
                            size={30}
                            className="text-[#D4AF37]"
                        />

                        <div>
                            <h1 className="text-2xl font-bold">
                                Détails de la commande
                            </h1>

                            <p className="text-gray-400 text-sm">
                                Référence : {order.id}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-300 text-sm mt-5">
                        <CalendarDays size={16} />
                        {new Date(order.createdAt).toLocaleString("fr-FR")}
                    </div>
                </div>

                {/* LISTE DES PRODUITS */}
                <h2 className="text-xl font-bold mb-5">
                    Produits commandés ({order.items.length})
                </h2>

                <div className="space-y-4">
                    {order.items.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl p-4 shadow-sm flex gap-4"
                        >
                            <div className="w-28 h-32 shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                                {item.is_video ? (
                                    <video
                                        src={item.image_url}
                                        muted
                                        autoPlay
                                        loop
                                        playsInline
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <img
                                        src={item.image_url}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-lg">
                                    {item.name}
                                </h3>

                                <p className="text-gray-500 text-sm mt-1">
                                    Quantité : {item.quantity}
                                </p>

                                <p className="text-[#B18B18] font-bold mt-2">
                                    Prix unitaire : {formatPrice(item.price)}
                                </p>

                                <p className="font-bold mt-2">
                                    Sous-total :{" "}
                                    {formatPrice(item.price * item.quantity)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* TOTAL */}
                <div className="bg-black text-white rounded-2xl p-6 mt-8">
                    <div className="flex justify-between text-gray-300">
                        <span>Nombre total d'articles</span>
                        <span>{order.cartCount}</span>
                    </div>

                    <div className="border-t border-white/20 my-5" />

                    <div className="flex justify-between items-center gap-3">
                        <span className="font-bold text-lg">
                            Total de la commande
                        </span>

                        <span className="text-[#D4AF37] text-2xl font-black">
                            {formatPrice(order.cartTotal)}
                        </span>
                    </div>
                </div>

                <Link
                    to="/home"
                    className="flex items-center justify-center gap-2 mt-8 text-black hover:text-[#D4AF37] font-bold"
                >
                    <ArrowLeft size={18} />
                    Retour à la boutique
                </Link>

            </main>
        </div>
    );
}
