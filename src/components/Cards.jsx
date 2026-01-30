import React from 'react'
import Upper from './Upper.jsx'

const Cards = (props) => {
  return (
    <div>
        <Upper cardData={props.cardData} />
        <Lower cardData={props.cardData} />

    </div>
  )
}

export default Cards