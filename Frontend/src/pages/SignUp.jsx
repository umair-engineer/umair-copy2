
import axios from 'axios'
import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import api from '../api/api'


function SignUp() {

    // const [name, setName] = useState("")
    // const [email, setEmail] = useState("")
    // const [password, setPassword] = useState("")

    const navigate = useNavigate()
    const [form ,setForm]=useState({
        name:"",
        email:"",
        password:""

    })

    const hendelchenge=(event)=>{
        const {name,value}=event.target
        setForm ({
            ...form,
            [name]:value
        })


    }


    const SignUpkaApi = async () => {

        try {
            const { data } = await api.post("/signUp",form,
                
                {withCredentials:true});

            if (data.success) {
                alert(data.msg)

                // setName('')
                // setEmail('')
                // setPassword('')

                navigate('/Login')
            }
            else {
                alert(data.msg)
            }

        } catch (error) {
            console.log(error)
            alert(error.response?.data?.msg || "Signup failed")
        }
    }


    return (
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">

            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Sign up to get started with us
                </p>

                <div className="space-y-5">

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Full Name
                        </label>
                        <input
                            value={form.name}
                            name='name'
                            onChange={hendelchenge}
                            // onChange={(event) => setName(event.target.value)}
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Email Address
                        </label>
                        <input
                            value={form.email}
                            name='email'
                            onChange={hendelchenge}
                            // onChange={(event) => setEmail(event.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>
                        <input
                            value={form.password}
                            name='password'
                            onChange={hendelchenge}
                            // onChange={(event) => setPassword(event.target.value)}
                            type="password"
                            placeholder="Create a password"
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        onClick={SignUpkaApi}
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                    >
                        Create Account
                    </button>

                </div>

                <p className="text-center text-gray-500 mt-6">
                    Already have an account?
                    <Link to="/Login" className="text-blue-600 font-semibold cursor-pointer ml-1 hover:underline">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    )
}

export default SignUp
