import { initialOrders } from "../data/ordersData.js";
import { useLocalStorage } from "./useLocalStorage.js";

export function useOrders() {
    const [storedOrders, setOrders] = useLocalStorage("marketlane-orders", initialOrders);
    const orders = Array.isArray(storedOrders) ? storedOrders : initialOrders;

    const updateOrderStatus = (id, status) => {
        setOrders((current) =>
            (Array.isArray(current) ? current : initialOrders).map((order) =>
                order.id === id ? { ...order, status } : order,
            ),
        );
    };

    const updateManyOrderStatuses = (ids, status) => {
        const selected = new Set(ids);
        setOrders((current) =>
            (Array.isArray(current) ? current : initialOrders).map((order) =>
                selected.has(order.id) ? { ...order, status } : order,
            ),
        );
    };

    const resetOrders = () => setOrders(initialOrders);

    return { orders, updateOrderStatus, updateManyOrderStatuses, resetOrders };
}
