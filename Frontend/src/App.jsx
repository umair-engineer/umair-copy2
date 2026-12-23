import React from 'react'
import { Routes,Route, Navigate } from 'react-router-dom'
import SignUp from './pages/SignUp.jsx'
import LogIn from './pages/LogIn.jsx'
import Dashbord from './pages/Dashbord.jsx'
import Layout from './components/Layout.jsx'
export const App = () => {

  return (
    <div>
      <Routes>
        <Route path='/' element={<SignUp/>}/>
        <Route path='/LogIn' element={<LogIn/>}/>
        <Route element={<Layout/>}>
        <Route path='/' element={<Navigate to="/dashbord"/>}/>

          
        <Route path='/dashbord' element={<Dashbord/>}/>
        </Route>

      </Routes>
    </div>
  )
}

export default App