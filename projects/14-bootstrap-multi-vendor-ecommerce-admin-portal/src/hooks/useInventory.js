import { initialProducts } from "../data/inventoryData.js";
import { useLocalStorage } from "./useLocalStorage.js";

export function useInventory() {
    const [storedProducts, setProducts] = useLocalStorage("marketlane-products", initialProducts);
    const products = Array.isArray(storedProducts) ? storedProducts : initialProducts;

    const saveProduct = (product) => {
        if (product.id) {
            setProducts((current) =>
                (Array.isArray(current) ? current : initialProducts).map((item) =>
                    item.id === product.id ? { ...item, ...product } : item,
                ),
            );
            return;
        }
        const id = `PR-${String(Date.now()).slice(-6)}`;
        setProducts((current) => [
            { ...product, id },
            ...(Array.isArray(current) ? current : initialProducts),
        ]);
    };

    const updateStock = (id, stock) => {
        setProducts((current) =>
            (Array.isArray(current) ? current : initialProducts).map((product) =>
                product.id === id
                    ? { ...product, stock: Math.max(0, Number(stock) || 0) }
                    : product,
            ),
        );
    };

    const resetProducts = () => setProducts(initialProducts);

    return { products, saveProduct, updateStock, resetProducts };
}
