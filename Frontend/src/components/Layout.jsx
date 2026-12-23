import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
    <div className='flex min-h-screen bg-gray-50'>

        <div className='border-r w-52'>
            <Link className='py-5 px-5 text-2xl font-bold' to='/dashbord'>Dashboard</Link>
        </div>


        <div className="flex-1 p-8">
            <Outlet/>
        </div>
    </div>
    </>
  )
}

export default Layout