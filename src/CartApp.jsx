import { useReducer, useState, useEffect } from "react";
import { CartView } from "./components/CartView";
import { CatalogView } from "./components/CatalogView";
import { itemsReducer } from "./reducer/ItemsReducer";
import { AddProductCart, DeleteProductCart, UpdateQuantityProductCart } from "./reducer/itemsAction";

const initialCartItem = JSON.parse(sessionStorage.getItem('cart')) || [];
// {
//     // product: {},
//     // quantity: 0,
//     // price: 0
// }

export const CartApp = () => {

    const [cartItems, dispatch] = useReducer(itemsReducer, initialCartItem);

     useEffect(() => {
        sessionStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const handlerAddProductCart = (product) => {

        const hasItem = cartItems.find((item) => item.product.id === product.id);

        if (hasItem) {
            dispatch({
                type: UpdateQuantityProductCart,
                payload: product,
            })
        } else {
            dispatch({
                type: AddProductCart,
                payload: product,
            })
        }
    }

    const handlerDeleteProductCart = (id) => {
        dispatch({
            type: DeleteProductCart,
            payload: id,
        })
    }

    return (<>
        <div className="container">

            <h3>Cart app</h3>

            <CatalogView handler={handlerAddProductCart} />

            {cartItems?.length <= 0 ||
                (
                    <div className="my-4 w-50">
                        <CartView items={cartItems} handlerDelete={handlerDeleteProductCart} />
                    </div>
                )}

        </div>

    </>)
}