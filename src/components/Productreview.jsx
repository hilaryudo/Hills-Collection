import React from 'react'

const Productreview = ({ reviews }) => {

  return (
    <div>
        {reviews.map((review, index) => (
            <div key={index} className='p-3 my-4 rounded-md shadow-2xl text-gray-800' >
                <p>Rating: {review.rating}</p>
                <p>Comment: {review.comment}</p>
                <p>Date: {review.date}</p>
                <p>Reviewer Name: {review.reviewerName}</p>
                <p>Reviewer Email: {review.reviewerEmail}</p>
            </div>
        ))}
    </div>
  )
}

export default Productreview