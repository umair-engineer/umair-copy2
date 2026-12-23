import axios from 'axios'
import React from 'react'
import toast, { Toaster } from "react-hot-toast"
import { useState } from 'react'


function Signup() {

  const [data, setData] = useState({})
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const handelSubmit = async () => {

      const { data } = await axios.post("http://localhost:5000/SignUp",{name,email,password});
      alert(data)


  }



  return (
    <div className="min-h-screen bg-blue-100 flex justify-center items-center p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">

        <div className="text-center mb-8">
          <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex justify-center items-center mx-auto mb-4">
            <span className="text-3xl">👤</span>
          </div>
          <Toaster />
          <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Sign up to get started
          </p>
        </div>








        <div className="mb-5">
          <label className="block text-gray-700 font-semibold mb-2">
            Full Name
          </label>

          <input
            onChange={(event) => setName(event.target.value)}
            type="text"
            placeholder="Enter your full name"
            className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-semibold mb-2">
            Email Address
          </label>

          <input
            onChange={(event) => setEmail(event.target.value)}

            type="email"
            placeholder="Enter your email"
            className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Password
          </label>

          <input
            onChange={(event) => setPassword(event.target.value)}

            type="password"
            placeholder="Create a password"
            className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
          />
        </div>

        <button onClick={handelSubmit}

          className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 hover:shadow-lg transition duration-300">
          Create Account →
        </button>

        <p className="text-center text-gray-500 text-sm mt-6">
          Create your account and get started!
        </p>

      </div>
    </div>
  )
}

export default Signup
