import { useEffect , useState } from "react";

import API from "../services/api"

import ProductCard from "./ProductCard"


function ProductList ({addToCart}) {

    const [ products , setProducts ] = useState([]);
    
    useEffect(() => {

        fetchProducts();


    },[]);

    const fetchProducts = async() => {

        const response = await API.get("/products");

        setProducts(response.data);
        
    };
    return (

        <div className="product-grid">
            {
                products.map ((product) => (

                    <ProductCard 
                        key={product._id}
                        product={product}

                    addToCart={addToCart} />
                )             
            )
            } 


        </div>

    );
}

export default ProductList