import { useState } from 'react'
import {createBrowserRouter, Link, RouterProvider} from 'react-router-dom'
import Navbar from './Components/Navbar'
import './App.css'
function App() {

  const router = createBrowserRouter([
    {path:"/" , element:<Navbar/>}
  ])
  return (
    <>
      <main>
        <RouterProvider router={router} />
      </main>
    </>
  )
}

export default App
