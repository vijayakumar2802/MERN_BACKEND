import React from 'react'
import { useState } from 'react'
const App = () => {
  const[value, setValue] = useState("")
  const[count, setCount] = useState([])
  const[clear, setClear] = useState(false)
  const handleChange = (e) => {
    setValue(e.target.value)
  }

  const handleClick = () => {
    setCount((prevCount) => [...prevCount, value])
  
  }

  // const handleClear = (data, item) => {
  //   setValue(data)
  //   setClear(item)
  // }


  return (<>
    <input type="text" value={value} onChange={handleChange}/>
    <button onClick={handleClick}>Insert</button>
    <button onClick={() => handleClear(item, index)}>Clear</button>
  
    <div> 
      {count.map((item, index) => (
        <p key={index}>{item}</p>
      ))}   
    </div>
  </>
    
  )
}
export default App