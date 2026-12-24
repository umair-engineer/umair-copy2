
import { useState, useEffect } from 'react'
import api from '../api/api.js'

const User = () => {

    const [showForm, setShowForm] = useState(false)
    const [name, setName] = useState("")
    const [email,setEmail] =useState("")
    const [password, setPassword] =useState("")
    const [users, setUsers] = useState([])
    const [updata, setUpdata] = useState("")

    const getUsers = async () => {
        const { data } = await api.get('/getusers')
        setUsers(data)
    }

    const resetForm = ()=>{
        setShowForm(false)
        setName("")
        setUpdata("")
    }
    const handleSubmit = async () => {
        try {

        if (updata) {
            await api.post("/updataUser", {name,_id: updata._id, email, password})
        
        }else {
            await api.post("/createUsers", { name, email, password })
        }
        resetForm()
        getUsers()
        
    } catch (error) {
    console.log("Something went wrong");
            
    }

    }

    const handleEdit = (data) => {
        setUpdata(data)
        setName(data.name)
        setShowForm(true)
    }

    const handleDelete = async (id) => {
       const{data}= await api.post("/deleteUser", { id })
        getUsers()
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-6xl mx-auto">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            User Management
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage your students information
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setShowForm(!showForm)
                            setName("")
                            setUpdata("")
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
                    >
                        + Add User
                    </button>

                </div>


                {/* Form */}

                {showForm && (

                    <div className="bg-white p-6 rounded-xl shadow mb-8">

                        <h2 className="text-xl font-bold text-gray-800 mb-5">
                            {updata ? "Update User" : "Add New User"}
                        </h2>

                        <div className="flex gap-4">

                            <input
                                type="text"
                                placeholder="Enter user name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                className="border border-gray-300 rounded-lg px-4 py-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
                            /> 
                             <input
                                type="text"
                                placeholder="Enter user email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                className="border border-gray-300 rounded-lg px-4 py-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
                            />
                                <input
                                type="text"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                className="border border-gray-300 rounded-lg px-4 py-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                onClick={handleSubmit}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-lg font-semibold"
                            >
                                {updata ? "Update" : "Save"}
                            </button>

                        </div>

                    </div>

                )}


                {/* Table */}

                <div className="bg-white rounded-xl shadow overflow-hidden">

                    <div className="p-6 border-b flex justify-between items-center">

                        <h2 className="text-xl font-bold text-gray-800">
                            Student Information
                        </h2>

                        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                            Total Users: {users.length}
                        </span>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-100 text-gray-600">

                                <tr>
                                    <th className="px-6 py-4">#</th>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4 text-center">Actions</th>
                                </tr>

                            </thead>

                            <tbody className="divide-y divide-gray-200">

                                {users.map((user, index) => (

                                    <tr
                                        key={user._id}
                                        className="hover:bg-gray-50 transition"
                                    >

                                        <td className="px-6 py-4 text-gray-600">
                                            {index + 1}
                                        </td>

                                        <td className="px-6 py-4 font-semibold text-gray-800">
                                            {user.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                                {user.role}
                                            </span>

                                        </td>

                                        <td className="px-6 py-4">

                                            <div className="flex justify-center gap-3">

                                                <button
                                                    onClick={() => handleEdit(user)}
                                                    className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 rounded-lg font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(user._id)}
                                                    className="bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-lg font-medium"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-10 text-gray-400">
                                            No Users Found
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default User
