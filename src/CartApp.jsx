import { useState } from "react";
import { CartView } from "./components/CartView";
import { CatalogView } from "./components/CatalogView";

const initialCartItem = [
    // {
    //     // product: {},
    //     // quantity: 0,
    //     // price: 0
    // }
]

export const CartApp = () => {

    const [cartItems, setCartItems] = useState(initialCartItem);

    const handlerAddProductCart = (product) => {

        const hasItem = cartItems.find((item) => item.product.id === product.id);

        if (hasItem) {

            // setCartItems([...cartItems.filter((item) => item.product.id !== product.id),
            //     {
            //         product,
            //         quantity : hasItem.quantity + 1
            //     }
            // ]);

            setCartItems(cartItems.map(item => {
                if (item.product.id === product.id) item.quantity = item.quantity + 1;
                return item;
            }));
        }else {
            setCartItems([...cartItems,
            {
                product,
                quantity: 1,
                total: product.price * 1
            }
            ])
        }
    }

    return (<>
        <div className="container">

            <h3>Cart app</h3>

            <CatalogView handler={handlerAddProductCart} />

            <div className="my-4 w-50">
                <CartView items={cartItems} />
            </div>

        </div>

    </>)
}