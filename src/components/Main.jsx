import React from 'react'
import {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'

const url = "https://dummyjson.com/products";

const Main = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [products, setProducts] = useState([]);

    const getProducts = async() => {
        try {
            const res = await fetch(url);
            const data = await res.json();
            console.log(data);
            setProducts(data.products);
            setIsLoading(false);
        } catch (error) {
            console.log(error);
            setIsError(true);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    if (isLoading) {
        return(
            <h1 className="text-center text-blue-500 text-4xl font-bold">Loading Products........</h1>
        )
    }
    if (isError) {
        return(
            <h1 className="text-center text-red-700 text-4xl font-bold">Error, try again.........</h1>
        )
    }

  return (
    <div className='max-w-6xl mx-auto p-2'>
       <h1 className="text-center text-4xl font-bold p-4 text-green-950">List Of Products</h1> 
       <div className="flex gap-2 flex-wrap justify-center">
        {products.map((product) => {
            return(
               <Link key={product.id} to={`/product/${product.id}`}>
                 <div className="bg-green-200 rounded p-4 m-2 shadow max-w-[200px]">
                     <img src={product.thumbnail} alt={product.title} />
                     <p>{product.title}</p>
                     <p>${product.price}</p>
                     <p className="text-red-500">Items left: {product.stock}</p>
                 </div>
               </Link>

            )
        })}
       </div>
    </div>
    
   )
}



export default Main