
import React, { useState } from 'react'
import axios from 'axios'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Products from './Dashbord.jsx'

function LogIn() {
const [email, setEmail]=useState("")
const [password, setPassword]=useState("")
const navigate = useNavigate()


const LogeInKaAPI =async ()=>{
  const {data} = await axios.post("http://localhost:5000/LogIn",{
        email,
        password
    })

alert(data.msg)
console.log(data);
// if (data.success) {
//   navigate("/Products")
  
// }



}

    return (
    <div className="min-h-screen bg-blue-100  flex justify-center items-center p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">

        <div className="text-center mb-8">

          <div className="bg-indigo-100 w-16 h-16 rounded-2xl flex justify-center items-center mx-auto mb-4">
            <span className="text-3xl">🔐</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Welcome Back!
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your account
          </p>

        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-semibold mb-2">
            Email Address
          </label>

          <input
          onChange={(event)=>setEmail(event.target.value)}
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
          onChange={(event)=>setPassword(event.target.value)}
            type="password"
            placeholder="Enter your password"
            className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
          />
        </div>

        <Link to='/dashbord'>
        <button 
        onClick={LogeInKaAPI}
        className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 hover:shadow-lg transition duration-300">
          Login →
        </button>
        </Link>

        <p className="text-center text-gray-500 text-sm mt-6">
          Welcome back! Login to continue.
        </p>

      </div>

    </div>
  )
}

export default LogIn
