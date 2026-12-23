
import React, { useState } from 'react'

const App = () => {

  const [userData, setUserData] = useState({userName: "",userEmail: "",userAge: ""})

  const [arr, setArr] = useState([])

  const [editId, setEditId] = useState(null)



  const handleChange = (e) => {
    setUserData({...userData,[e.target.name]: e.target.value})
  }



  const handleClick = (e) => {
    e.preventDefault()

    if (editId !== null) {

      setArr((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, ...userData } : item))

      alert("Successfully Updated!")

      setEditId(null)

    } else {

      const obj = {id: Date.now(),...userData }

      setArr((prev) => [...prev, obj])

      alert("Successfully Added!")
    }

    setUserData({userName: "",userEmail: "",userAge: ""})
  }


  const handleEdit = (item) => {
    setUserData({userName: item.userName,userEmail: item.userEmail,userAge: item.userAge })

    setEditId(item.id)
  }



  const handleCancel = () => {
    setEditId(null)

    setUserData({ userName: "", userEmail: "",userAge: ""})
  }



  const handleDelete = (id) => {
    setArr((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="container">

      <h1>User Management</h1>

      <form onSubmit={handleClick}>

        <input type="text" name="userName" placeholder="Enter Your Name" value={userData.userName} onChange={handleChange} />

        <input type="email" name="userEmail" placeholder="Enter Your Email" value={userData.userEmail} onChange={handleChange} />

        <input type="number" name="userAge" placeholder="Enter Your Age" value={userData.userAge} onChange={handleChange} />

        <button type="submit"> {editId !== null ? "Update" : "Add Task"} </button>

        {editId !== null && (
          <button type="button" onClick={handleCancel}> Cancel</button>
        )}

      </form>

      <h2>Submitted Data</h2>

      {arr.map((item) => (

        <div key={item.id} className="user-card">

          <p>ID: {item.id}</p>
          <p>Name: {item.userName}</p>
          <p>Email: {item.userEmail}</p>
          <p>Age: {item.userAge}</p>

          <button onClick={() => handleEdit(item)}> Edit</button>

          <button onClick={() => handleDelete(item.id)}> Delete</button>

        </div>

      ))}

    </div>
  )
}

export default App
