import React from 'react'

const Contact = () => {
  return (
    <>
    
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <form className="bg-white p-8 rounded-lg shadow-lg w-96">

        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Contact Us
        </h1>

        <label htmlFor="name" className="block mb-2 font-semibold">
          Name:
        </label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          className="w-full p-2 border rounded-md mb-4 outline-none focus:border-blue-500"
        />

        <label htmlFor="email" className="block mb-2 font-semibold">
          Email:
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          className="w-full p-2 border rounded-md mb-4 outline-none focus:border-blue-500"
        />

        <label htmlFor="message" className="block mb-2 font-semibold">
          Message:
        </label>
        <textarea
          id="message"
          placeholder="Enter your message"
          className="w-full p-2 border rounded-md mb-4 outline-none focus:border-blue-500"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>

      </form>
    </div>
    </>
  )
}

export default Contact