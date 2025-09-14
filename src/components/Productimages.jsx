import React, {useState} from 'react'

const Productimages = ({images}) => {
    if (images.length === 1) {
        return (
            <div>
                <img src={Productimages.images[0]} alt="" />
            </div>
        )
 }

        const [currentIndex, setCurrentIndex] = useState(0);
        const handleNext = () => {
            setCurrentIndex(prevIndex => 
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            )
        };
        const handlePrev = () => {
            setCurrentIndex(prevIndex =>
                prevIndex === 0 ? images.length - 1 : prevIndex - 1
            )
        }
    
  return (
    <div>
        <img src={images[currentIndex]} alt={`Product image ${currentIndex}`} className='w-[300px] object-cover' />
        <div>
            <button onClick={handlePrev}>Prev</button>
            <button onClick={handleNext}>Next</button>
        </div>
    </div>
  )
}

export default Productimages