
import React from 'react'
import { Link, Outlet } from 'react-router'

export const AuthLayout = () => {
  return (
    <div className='flex bg-amber-200 min-h-screen '>

      <aside className='w-60 flex flex-col bg-blue-400 items-center gap-2 pt-4  '>
        <Link to="login">Login</Link>
        <Link to="signup">Sign Up</Link>
      </aside>

      <div className='bg-emerald-700 w-full ' >
        <Outlet/>
      </div>

    </div>
  )
}
