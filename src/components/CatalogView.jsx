import { useEffect, useState } from "react";
import { getProducts } from "../service/productService";
import { CatalogItem } from "./CatalogItem";

export const CatalogView = ({ handler }) => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        setProducts(getProducts());
    }, []);

    return (<>

        <div className="row">

            {products.map(product => (
                <div className="col-4 my-2" key={product.id}>
                    <CatalogItem
                        id = {product.id}
                        name={product.name}
                        description={product.description}
                        price={product.price} 
                        handler = { handler }/>
                </div>
            ))}

        </div>
    </>)
}