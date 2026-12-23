
import React from 'react'
import { useState } from 'react'

const App = () => {

  const [value, setValue] = useState("")
  const [count, setCount] = useState([])
  const [clear, setClear] = useState(null)

  const handleChange = (e) => {
    setValue(e.target.value)
  }


  const handleClick = () => {

    if (value.trim() === "") {
      alert("Please enter fruit name")
      return
    }

    if (clear !== null) {

      const update = count.map((item, index) =>
        index === clear ? value : item
      )

      setCount(update)
      setClear(null)

    } else {

      setCount((prevCount) => [...prevCount, value])

    }

    setValue("")
  }


  const handleEdit = (item, index) => {
    setValue(item)
    setClear(index)
  }


  const handleDelete = (index) => {

    const remove = count.filter(
      (item, i) => i !== index
    )

    setCount(remove)
  }

  return (
    <>

      <h2>Fruit List</h2>

      <input type="text" value={value} onChange={handleChange} placeholder="Enter fruit name"/>

      <button onClick={handleClick}>
        {clear !== null ? "Update" : "Insert"}
      </button>

      <div>

        {count.map((item, index) => (

          <p key={index}>

            {item}

            <button onClick={() => handleEdit(item, index)}>
              Edit
            </button>

            <button onClick={() => handleDelete(index)}>
              Delete
            </button>

          </p>

        ))}

      </div>

    </>
  )
}

export default App
