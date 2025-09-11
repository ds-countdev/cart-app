import { products } from "../data/products"

export const getProducts = () => {

    return products;
}

export const calculateTotal = (items) => {
    return items.reduce((accomulator, item) => accomulator + item.product.price * item.quantity, 0);
}