import React from 'react'

const Upper = (props) => {
  return (
    <div className='upper'>
         <h2>{props.cardData.title}</h2>
         <p>{props.cardData.description}</p>
         <p>Price: {props.cardData.price}</p>
         <img src={props.cardData.image} alt={props.cardData.title} />
    </div>
  )
}

export default Upper