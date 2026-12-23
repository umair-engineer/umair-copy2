import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom"
import Loyout from './Components/Loyout.jsx'
import Product from './pages/Product.jsx'
import Category from './pages/Category.jsx'
import SignUp from './pages/SignUp.jsx'
import ProtectedRoutes from './Components/ProtectedRoutes.jsx'
import PublicRoutes from './Components/PublicRoutes.jsx'
import User from './pages/User.jsx'
import Login from './pages/Login.jsx'

const App = () => {
  return (
    <div>
      <Routes>
        
        <Route element={<PublicRoutes />}>
          <Route path="/Login" element={<Login />} />
          <Route path="/SignUp" element={<SignUp />} />
        </Route>

        <Route element={<Loyout />}>
          <Route element={<ProtectedRoutes />}>

            <Route path='/' element={< Navigate to="/Product" />} />
            <Route path='/Product' element={<Product />} />
            <Route path='/categories' element={<Category />} />
            <Route path='/user' element={<User />} />

          </Route>

        </Route>





      </Routes>






    </div>
  )
}

export default App