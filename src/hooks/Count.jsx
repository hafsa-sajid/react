
// import React, { useState } from 'react'

// // function Count() {
// //   const [count,setCount] = useState(0)
// //   const handleButton = () => {
// //     setCount(()=> count + 1)
// //   }
// //   return (
// //     <>
// //      <h1>{count}</h1>
// //      <button className='bg-slate-400 border-2 bg-radial rounded-2xl hover:to-blue-600 cursor-pointer' onClick={handleButton}>click me to count</button> 
// //     </>
// //   )
// // }


//   // derived-state

// function Count() {
//   const [items, setItems] = useState(['Apple', 'Banana' , 'Mango']);

//   // Ye Derived State hai!
//   // Jab bhi 'items' change hoga, ye automatically recalculate ho jayega.
//   const itemCount = items.length; 

//   return (
//     <>
//       <p>Total Items: {itemCount}</p>
//       <button onClick={() => setItems([...items, 'Orange'])}>Add Item</button>
//     </>
//   );
// }







// export default Count
