export const CatalogItem = ({id, name, description, price, handler}) => {

    const onAddProduct = (product) => {
        console.log(product);
        handler(product);
    }

    return (<>
        <div className="card">
            <div className="card-body">
                <p className="card-tittle">{name}</p>
                <p className="card-text">{description}</p>
                <p className="card-text">$ {price} USD</p>
                <button 
                className="btn btn-primary"
                onClick={() => onAddProduct({id, name, description, price})}
                >Add</button>
            </div>
        </div>
    </>)
}
