
import React, { useState, useEffect } from "react";
import Home from "./pages/Home";
import "./App.css";
import ProduitsBracelet from "./pages/ProduitsBracelet";
import ProduitsPerruque from "./pages/ProduitsPerruque";
import ProduitsMontre from "./pages/ProduitsMontre";
import ProductDetails from "./pages/ProductDetails";
import CommandeDetails from "./pages/CommandeDetails";
import Panier from "../src/pages/panier";

import { Routes, Route } from "react-router-dom";
import { CartProvider } from "../src/context/CartContext";

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="splash-screen min-h-screen flex flex-col items-center justify-center z-30 bg-gradient-to-tr from-[#745903] via-[#dbbc0e] to-black animate-gradient bg-[length:300%_300%]">
                <div className="relative mb-6">
                    <img
                        src="/img/Evahh.jpeg"
                        className="loader-logo h-25 w-20 rounded-full object-cover border-4 border-white z-50 shadow-3xl animate-pulse"
                        alt="Logo EvaStore"
                    />
                </div>

                <h1 className="text-2xl md:text-4xl z-50 text-center font-bold text-white drop-shadow-md tracking-widest animate-pulse uppercase">
                    Bienvenue chez{" "}
                    <span className="text-black animate-bounce">
                        EvaStore
                    </span>
                </h1>

                <div className="mt-4 w-24 h-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full bg-black animate-progress"></div>
                </div>
            </div>
        );
    }

    return (
        <CartProvider>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />

                <Route
                    path="/produits-bracelet"
                    element={<ProduitsBracelet />}
                />

                <Route
                    path="/produits-perruque"
                    element={<ProduitsPerruque />}
                />

                <Route
                    path="/produits-montre"
                    element={<ProduitsMontre />}
                />

                <Route path="/products/:id" element={<ProductDetails />} />

                <Route path="/panier" element={<Panier />} />
                <Route
                 path="/commande/:id"
    element={<CommandeDetails />}
    />
            </Routes>
        </CartProvider>
    );
}

export default App;
