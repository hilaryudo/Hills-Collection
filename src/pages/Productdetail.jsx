import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Productreview from '../components/Productreview'


const Productdetail = () => {
    const { productId } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [product, setProduct] = useState({});

    const url = `https://dummyjson.com/products/${productId}`;

        const ratingColor = (rating) => {
            if (rating >= 4) {
                return 'text-green-600';
            } else if (rating >= 3) {
                return 'text-yellow-600';
            } else {
                return 'text-red-600';
            }
        }

      const getProduct = async() => {
             try {
                 const res = await fetch(url);
                 const data = await res.json();
                 console.log(data);
                 setProduct(data);
                 setIsLoading(false);
             } catch (error) {
                 console.log(error);
                 setIsLoading(false);
             }
         };
     
         useEffect(() => {
             getProduct();
         }, []);

         


    if (isLoading) {
        return( <h1 className="text-center text-black text-4xl font-bold">Loading Product........</h1>)
    }

  return (
    <div className='max-w-[1200px] mx-auto p-4 text-black '>
        <div className='grid grid-cols-2 gap-4 my-5 '>
            <div>
                <img src={product.images[0]} alt={product.title} 
                className='w-[300px] object-cover' /> 
                <h3 className='text-2xl font-semibold my-2 text-center'>Reviews</h3>
                <Productreview reviews={product.reviews} />
            </div>
            <div>
                <h1 className='text-2xl font-bold'>{product.title}</h1>
                <p className='text-lg font-semibold'>Brand: {product.brand}</p>
                <p className='text-gray-800'>{product.description}</p>

               <div className='flex gap-3 items-center my-3'>
                 <p className='text-3xl font-semibold'>Price: ${product.price}</p>
                 <p className='line-through border p-2 text-sm'>{product.discountPercentage}</p>
                 <p className={ratingColor(product.rating)}>{product.rating}</p>
               </div>
               <div className='flex gap-4 my-3 bg-green-800 text-white p-3 rounded-sm'>
                <p>{product.shippingInformation}</p>
                <p>{product.availabilityStatus}</p>
               </div>
            </div>
        </div>
    </div>
  )
}

export default Productdetail