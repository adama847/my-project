
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "evahstore_cart_v1";

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    });

    // Sauvegarde automatique sur le navigateur du visiteur
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    // Ajouter un produit
    const addToCart = (product) => {
        setCart((previousCart) => {
            const existing = previousCart.find(
                (item) => String(item.id) === String(product.id)
            );

            if (existing) {
                return previousCart.map((item) =>
                    String(item.id) === String(product.id)
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...previousCart,
                {
                    id: product.id,
                    name: product.name,
                    price: Number(product.price) || 0,
                    image_url: product.image_url || "",
                    is_video: Boolean(product.is_video),
                    category: product.category || "",
                    quantity: 1,
                },
            ];
        });
    };

    // Modifier la quantité
    const updateQuantity = (id, quantity) => {
        const safeQuantity = Math.max(1, Number(quantity) || 1);

        setCart((previousCart) =>
            previousCart.map((item) =>
                String(item.id) === String(id)
                    ? { ...item, quantity: safeQuantity }
                    : item
            )
        );
    };

    // Supprimer un produit
    const removeFromCart = (id) => {
        setCart((previousCart) =>
            previousCart.filter(
                (item) => String(item.id) !== String(id)
            )
        );
    };

    // Vider le panier
    const clearCart = () => setCart([]);

    const cartCount = useMemo(
        () => cart.reduce((total, item) => total + item.quantity, 0),
        [cart]
    );

    const cartTotal = useMemo(
        () =>
            cart.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            ),
        [cart]
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart doit être utilisé dans CartProvider");
    }

    return context;
}
