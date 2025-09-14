import React from 'react'
import {useState, useEffect} from 'react'

const url = 'https://dummyjson.com/products/categories'

const Categories = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [categories, setCategories] = useState([]);

    const getCategories = async() => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
        setCategories(data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);        
      }
    };
   

    useEffect(() => {
      getCategories();
    }, []);

    if (isLoading) {
      return <h1 className="text-center text-blue-500 text-4xl font-bold">Loading Categories......</h1>;
    }

    return (
    <div className='max-w-5xl mx-auto p-2'>
      <h1 className="text-center text-2xl font-bold p-4 text-green-950">Categories Of Products</h1>
      <div className='flex flex-wrap gap-2'>
        {categories.map((category) => {
          return(
            <button key={category.slug}
             className='border border-black rounded-sm p-2 cursor-pointer bg-green-200 hover:bg-green-700 hover:text-white'
             >
             {category.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Categories