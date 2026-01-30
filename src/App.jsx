import React from 'react'
import Cards from './components/Cards.jsx'

const cardData={
    title:"Master Basters ",
    description:"Learn React from Scratch",
    price:9999,
    image:"https://img.freepik.com/free-vector/gradient-online-course-social-media-post-template_23-2149432221.jpg?w=740&t=st=1687332633~exp=1687333233~hmac=5f4f3e2f3e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4e"
  }
const App = () => {
  return (
   
   <div>
      
      <Cards cardData={cardData}/>
    </div>
  )
}

export default App
