import { useEffect, useState } from "react";

const storageKey = "northline-demo-cart";

function readSavedCart() {
    try {
        const savedCart = window.localStorage.getItem(storageKey);
        const parsedCart = savedCart ? JSON.parse(savedCart) : [];

        return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
        return [];
    }
}

function useCart() {
    const [items, setItems] = useState(readSavedCart);

    useEffect(() => {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(items));
        } catch {
            // The cart still works for this page view if storage is unavailable.
        }
    }, [items]);

    function addItem(product, bundleId, quantity = 1) {
        const bundle = product.bundleOptions.find((option) => option.id === bundleId);

        if (!bundle) {
            return;
        }

        const itemId = `${product.id}:${product.finish}:${bundle.id}`;
        const amount = Math.min(99, Math.max(1, Number(quantity) || 1));

        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === itemId);

            if (existingItem) {
                return currentItems.map((item) =>
                    item.id === itemId
                        ? { ...item, quantity: Math.min(99, item.quantity + amount) }
                        : item,
                );
            }

            return [
                ...currentItems,
                {
                    id: itemId,
                    productId: product.id,
                    name: product.name,
                    finish: product.finish,
                    bundleId: bundle.id,
                    bundleLabel: bundle.label,
                    image: product.images[0].src,
                    imageAlt: product.images[0].alt,
                    unitPrice: product.price + bundle.price,
                    quantity: amount,
                    currency: product.currency,
                },
            ];
        });
    }

    function updateQuantity(itemId, quantity) {
        const amount = Number(quantity);

        if (!Number.isFinite(amount)) {
            return;
        }

        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === itemId
                    ? { ...item, quantity: Math.min(99, Math.max(1, Math.floor(amount))) }
                    : item,
            ),
        );
    }

    function removeItem(itemId) {
        setItems((currentItems) => currentItems.filter((item) => item.id !== itemId));
    }

    function clearCart() {
        setItems([]);
    }

    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);

    return { items, itemCount, subtotal, addItem, updateQuantity, removeItem, clearCart };
}

export default useCart;
