
import React, { useState } from 'react'

const App = () => {

  const [users, setUsers] = useState([])

  const [value, setValue] = useState({name: "",age: "",email: ""})

  const [editId, setEditId] = useState(null)

  const [editedUser, setEditedUser] = useState({})

  
  const handleChange = (e) => {

    const { name, value } = e.target

    setValue((prev) => ({
      ...prev,
      [name]: value
    }))

  }


  const handleInsert = () => {

    if (!value.name.trim() || !value.age || !value.email.trim()) {
      alert("Please fill all fields")
      return
    }

    const newUser = {
      id: Date.now(),
      ...value
    }

    setUsers((prev) => [...prev, newUser])

    setValue({name: "",age: "",email: ""})

  }

  
  const handleEdit = (user) => {

    setEditId(user.id)

    setEditedUser({ ...user })

    setValue({ name: user.name,age: user.age,email: user.email})

  }


  const handleUpdate = () => {

    if (!value.name.trim() || !value.age || !value.email.trim()) {
      alert("Please fill all fields")
      return
    }

    const update = users.map((user) =>
      user.id === editId
        ? { ...user, ...value }
        : user
    )

    setUsers(update)

    setEditId(null)

    setEditedUser({})

    setValue({ name: "", age: "",email: ""})

  }

 
  const handleCancel = () => {

    setEditId(null)

    setEditedUser({})

    setValue({ name: "", age: "",email: "" })

  }


  const handleDelete = (id) => {

    const remove = users.filter(
      (user) => user.id !== id
    )

    setUsers(remove)

    if (editId === id) {
      handleCancel()
    }

  }

  return (
    <>

      <h2>User Management</h2>

     

      <input type="text"name="name"placeholder="Enter Name"value={value.name}onChange={handleChange}/>
      <input type="number"name="age"placeholder="Enter Age"value={value.age}onChange={handleChange}/>
      <input type="email"name="email"placeholder="Enter Email"value={value.email}onChange={handleChange}/>

      {editId === null ? (

        <button onClick={handleInsert}>
          Insert
        </button>

      ) : (

        <>
          <button onClick={handleUpdate}>
            Update
          </button>

          <button onClick={handleCancel}>
            Cancel
          </button>
        </>

      )}

      <hr />

      <h3>User List</h3>

      

      {users.map((user) => (

        <div key={user.id}>

          <p>Name: {user.name}</p>

          <p>Age: {user.age}</p>

          <p>Email: {user.email}</p>

          <button onClick={() => handleEdit(user)}>
            Edit
          </button>

          <button onClick={() => handleDelete(user.id)}>
            Delete
          </button>

          <hr />

        </div>

      ))}

    </>
  )
}

export default App
