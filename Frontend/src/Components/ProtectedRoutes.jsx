import { useEffect, useState } from "react";
import api from "../api/api.js"
import { Navigate, Outlet } from "react-router-dom";




function ProtectedRoutes() {
    const [categories, setCategories] = useState(null)
    const [isLogin, setIsLogin] = useState(false)
    const [loading, setLoading] = useState(true)

    const getCategories = async () => {
        try {
            const res = await api.get("/crunntuser")
            localStorage.setItem("loginUser", JSON.stringify(res.data));

        if (res.status ===200) {
            setCategories(res.data)
            setIsLogin(true)
        }
        console.log(res);
        setLoading(false)
            

        } catch (error) {
            console.log(error);
            setIsLogin(false)
            setLoading(false)
            

        }   
    }
useEffect(()=>{
getCategories()
},[])


if (loading) {
return(
    <div>checking</div>
)    
}
return isLogin ? <Outlet/>: <Navigate to="/Login" replace/>
}



export default ProtectedRoutes