import { AddProductCart, DeleteProductCart, UpdateQuantityProductCart } from "./itemsAction";

export const itemsReducer = (state = [], action) => {

    switch (action.type) {
        case AddProductCart:
            return[
                ...state,
            {
                product: action.payload,
                quantity: 1,
            }];

        case UpdateQuantityProductCart:
            return state.map(item => {
                if (item.product.id === action.payload.id) 
                return {
                    ...item,
                    quantity: item.quantity + 1,
                };
            });

        case DeleteProductCart:
            return state.filter(item => item.product.id !== action.payload);
        default:
            break;

        
    }
}