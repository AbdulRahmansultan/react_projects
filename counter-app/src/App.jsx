import React, { useState } from 'react'

const App = () => {

  const [count,setCount] = useState(0);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#222831] text-[#DFD0B8]" >

      <h1 className="text-3xl font-bold mb-6" >
        My Counter App</h1>

      <h2 className="text-7xl font-bold mb-8">
        {count}</h2>

      <h3 className='text-xl font-semibold mb-8'>
        {count > 0 
        ? "Positive Number" : count == 0 ? "Zero" : "Negative Number" }
      </h3>
     
     <div className="flex flex-wrap justify-center gap-4">


    <button  onClick={() => setCount(count + 1)}
      className="px-6 py-3 rounded-lg bg-[#948979] text-white font-semibold shadow-lg  hover:scale-105 transition-all">
      Increment
    </button>

    <button onClick={() => setCount(count > 0 ? count -1 : 0 )}
      className='px-6 py-3 rounded-lg bg-[#393E46] text-white font-semibold shadow-lg hover:scale-105 transition-all'>
      Decrement
    </button>

    <button onClick={() => setCount(0)}
      className='px-6 py-3 rounded-lg bg-[#DFD0B8] text-[#222831] font-semibold shadow-lg hover:scale-105 transition-all'>
      Reset 
    </button>


     </div>
    </div>
  )
}

export default App
