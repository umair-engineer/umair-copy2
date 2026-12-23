import { useEffect, useState } from "react";
import api from "../api/api";
import { Navigate, Outlet } from "react-router-dom";



function PublicRoutes() {
    const [categories,setCategories]=useState(null)
    const [isLogin, setIsLogin]=useState(false)
    const [loading,setLoading]=useState(true)

    const getCategories=async ()=>{
        try {
            const res = await api.get("/crunntuser")
        if (res.status ===200) {
            setCategories(res.data)
            setIsLogin(true)
            
        }
        setLoading(false)
        console.log(res);
        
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
        <div>Checking</div>
    )
}
return isLogin ? <Navigate to="/Product" replace/> : < Outlet/> 
}

export default PublicRoutes