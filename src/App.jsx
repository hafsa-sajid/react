import React from 'react'
import styled from 'styled-components'
// import "tailwindcss";

function App() {
   const My = styled.h1`
    color: orange;
    font-style: italic

 ` ;
 const handleClick = () => {
  alert("hello hafsa")
  
 }
  return (
    
    <>
   
      <h1 className='text-orange-600 font-bold hover:text-blue-500 transition  cursor-pointer'>Hello,My name is Hafsa</h1>
      <h2>I am a MERN STACK Developer</h2>
      <h3 className='font-boldt hover:l-indigo-900 cursor-pointer'>Currently, I am BS Software Engineering Student</h3>
      .......
      <My>MY first bun React app</My>
      <button onClick={handleClick}>click me</button>
    </>
  )
}

export default App
