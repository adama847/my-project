
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ShoppingCart,
    Trash2,
    Plus,
    Minus,
    MessageCircle,
    ShoppingBag,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const PHONE_NUMBER = "221774186116";

export default function Panier() {
    const {
        cart,
        updateQuantity,
        removeFromCart,
        cartCount,
        cartTotal,
    } = useCart();

    const formatPrice = (price) =>
        Number(price).toLocaleString("fr-FR") + " FCFA";

   
const handleWhatsApp = () => {
    if (!cart.length) return;

    // Générer un identifiant unique
    const orderId = `EVH-${Date.now()}`;

    // Enregistrer une copie complète de la commande
    const order = {
        id: orderId,
        items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: Number(item.price),
            quantity: item.quantity,
            image_url: item.image_url,
            is_video: item.is_video,
            category: item.category,
        })),
        cartCount,
        cartTotal,
        createdAt: new Date().toISOString(),
    };

    // Sauvegarder la commande dans le navigateur
    localStorage.setItem(
        `evahstore_order_${orderId}`,
        JSON.stringify(order)
    );

    // Construire un seul lien vers toute la commande
    const orderUrl = `${window.location.origin}/commande/${orderId}`;

    const message =
        `Bonjour EvahStore ! Je souhaite commander :\n\n` +
        `Nombre d'articles : ${cartCount}\n` +
        `TOTAL : ${formatPrice(cartTotal)}\n\n` +
        `Voir toute ma commande ici :\n${orderUrl}\n\n` +
        `Merci de me confirmer la disponibilité et la livraison.`;

    const whatsappUrl =
        `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
};

    return (
        <div className="min-h-screen bg-[#f0eeee] text-black">

            {/* HEADER */}
            <header className="bg-black border-b border-[#D4AF37]/30">
                <div className="max-w-6xl mx-auto px-5 py-5 flex justify-between items-center">
                    <Link to="/home" className="text-[#D4AF37] text-2xl font-light tracking-widest">
                        EvahStore
                    </Link>

                    <Link
                        to="/home"
                        className="flex items-center gap-2 text-white hover:text-[#D4AF37]"
                    >
                        <ArrowLeft size={18} />
                        Boutique
                    </Link>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-10">

                <div className="flex items-center gap-3 mb-8">
                    <ShoppingCart className="text-[#B18B18]" size={30} />
                    <div>
                        <h1 className="text-3xl font-bold">Mon panier</h1>
                        <p className="text-gray-500 text-sm">
                            {cartCount} article(s) dans votre panier
                        </p>
                    </div>
                </div>

                {!cart.length ? (
                    <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
                        <ShoppingBag size={60} className="mx-auto text-[#D4AF37] mb-5" />

                        <h2 className="text-2xl font-bold">
                            Votre panier est vide
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Découvrez nos collections et ajoutez vos articles préférés.
                        </p>

                        <Link
                            to="/home"
                            className="inline-block mt-7 bg-black text-[#D4AF37] px-8 py-3 rounded-xl font-bold hover:bg-[#D4AF37] hover:text-black transition"
                        >
                            Découvrir la boutique
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

                        {/* ARTICLES */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl p-4 shadow-sm flex gap-4"
                                >
                                    <div className="w-24 h-28 shrink-0 bg-gray-100 rounded-xl overflow-hidden">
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
                                        <h3 className="font-bold text-lg truncate">
                                            {item.name}
                                        </h3>

                                        <p className="text-[#B18B18] font-bold mt-2">
                                            {formatPrice(item.price)}
                                        </p>

                                        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">

                                            <div className="flex items-center gap-3 border rounded-lg p-1">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    disabled={item.quantity <= 1}
                                                    className="p-1 disabled:opacity-30"
                                                    aria-label="Diminuer la quantité"
                                                >
                                                    <Minus size={16} />
                                                </button>

                                                <span className="font-bold min-w-5 text-center">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="p-1"
                                                    aria-label="Augmenter la quantité"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="flex items-center gap-1 text-red-500 text-sm hover:text-red-700"
                                            >
                                                <Trash2 size={16} />
                                                Supprimer
                                            </button>
                                        </div>

                                        <p className="font-bold text-black mt-3">
                                            Sous-total : {formatPrice(item.price * item.quantity)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* RÉCAPITULATIF */}
                        <div className="h-fit bg-black text-white rounded-2xl p-6 shadow-xl">
                            <h2 className="text-xl font-bold text-[#D4AF37]">
                                Résumé de la commande
                            </h2>

                            <div className="flex justify-between mt-7 text-gray-300">
                                <span>Articles</span>
                                <span>{cartCount}</span>
                            </div>

                            <div className="flex justify-between mt-4 text-gray-300">
                                <span>Sous-total</span>
                                <span>{formatPrice(cartTotal)}</span>
                            </div>

                            <div className="border-t border-white/20 my-6" />

                            <div className="flex justify-between items-center gap-3">
                                <span className="font-bold">Total</span>
                                <span className="text-[#D4AF37] text-xl font-black">
                                    {formatPrice(cartTotal)}
                                </span>
                            </div>

                            <button
                                onClick={handleWhatsApp}
                                className="w-full mt-7 bg-[#D4AF37] text-black py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition"
                            >
                                <MessageCircle size={20} />
                                Commander sur WhatsApp
                            </button>

                            <p className="text-gray-400 text-xs text-center mt-4">
                                La disponibilité et les frais de livraison seront confirmés par la boutique.
                            </p>

                            <Link
                                to="/home"
                                className="block text-center text-gray-300 hover:text-[#D4AF37] mt-6 text-sm"
                            >
                                Continuer mes achats
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
