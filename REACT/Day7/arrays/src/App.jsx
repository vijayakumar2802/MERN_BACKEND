import { useState } from 'react'

const App = () => {

  const [arr, setArr] = useState([
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Mobile", price: 25000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Accessories" },
    { name: "Keyboard", price: 1500, category: "Accessories" },
    { name: "Mouse", price: 800, category: "Accessories" },
    { name: "Smart Watch", price: 5000, category: "Electronics" },
    { name: "Shoes", price: 3000, category: "Fashion" },
    { name: "T-Shirt", price: 700, category: "Fashion" },
    { name: "Backpack", price: 1200, category: "Bags" },
    { name: "Camera", price: 40000, category: "Electronics" }
  ])

  
  const adding = () => {
    setArr((p) => [...p,
      { name: "New Item", price: 1000, category: "Miscellaneous" }
    ])
  }


  const updating = (userid) => {
    setArr((p) =>
      p.map((e, i) =>
        i === userid ? { ...e, price: e.price + 1000 } : e
      )
    )
  }


  const deleting = (userid) => {
    setArr((p) => p.filter((e, i) => i !== userid))
  }

  return (
    <>
      <button className="p-2 bg-green-500 text-white rounded" onClick={adding}>
        Add
      </button>

      <div>
        {arr.map((e, i) => (
          <div key={i}>
            <p>Name: {e.name}</p>
            <p>Price: {e.price}</p>
            <p>Category: {e.category}</p>

            <button className="p-2 bg-blue-500 text-white rounded" onClick={() => updating(i)}>
              Update
            </button>

            <button className="p-2 bg-red-500 text-white rounded" onClick={() => deleting(i)}>
              Delete
            </button>

            
          </div>
        ))}
      </div>
    </>
  )
}

export default App