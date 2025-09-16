import React, {useState} from 'react'

const Productimages = ({images}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    
    const handlePrev = () => {
        setCurrentIndex((prev) => (prev) === 0 ? images.length - 1 : prev - 1
        )
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        
    };

  return (
    <div className='flex items-center justify-center relative'>
        <img src={images[currentIndex]} 
        alt={`Product ${currentIndex + 1}`} 
        className='w-[300px] object-cover' />

        <button
        onClick={handlePrev}
        disabled={images.length <= 1}
        className={`p-2 rounded-full absolute left-2 top-1/2 -translate-y-1/2
        ${
            images.length <= 1 ? "bg-gray-300 cursor-not-allowed" : "bg-black text-white"
        }`}

     >
       </button>

       <button
        onClick={handleNext}
        disabled={images.length <= 1}
        className={`p-2 rounded-full absolute right-2 top-1/2 -translate-y-1/2
        ${
            images.length <= 1 ? "bg-gray-300 cursor-not-allowed" : "bg-black text-white"
        }`}>

     </button>
       
    </div>
  )
}

export default Productimages