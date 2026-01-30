import React from 'react'

const Navbar = (props) => {
    console.log(props.cardData);

  return (
    <div className='text-2xl bg-orange-700 flex  rounded-4xl m-10 mt-0.5 items-center justify-between text-white h-30 w-full px-8 py-4'>
       <h2>{props.cardData.title}</h2>
       <div className = "flex gap-10">
            <h4 className="hover:underline text-xl">Home</h4>
            <h4 className="hover:underline text-xl">About</h4>
            <h4 className="hover:underline text-xl">Contact</h4>
            <h4 className="hover:underline text-xl">Member</h4>
       </div>
    </div>
  )
}

export default Navbar