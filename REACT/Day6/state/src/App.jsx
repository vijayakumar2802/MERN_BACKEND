import { useState } from 'react'
const App = () => {

  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);

  }
  const [show, setShow] = useState(false)

  const handlechange = () => {
    setShow((p) => !p)
  }
  return (
    <>
    
    <button onClick={handleClick}>
      click me 
    </button>

    <h1>{count}</h1>




    <div className="flex flex-col items-center justify-center h-screen gap-4">

        <h1 className="text-2xl font-bold">Show and Hide Password</h1>

        <input
          type={show ? "text" : "password"}
          placeholder="Enter Password"
          className="border p-2 rounded-lg"
        />

        <button
          onClick={handlechange}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          {show ? "Hide" : "Show"}
        </button>

      </div>
    </>
  )
}

export default App