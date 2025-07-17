import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from '../components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../components/Home/Home'
import Employee from '../components/Employee/Employee'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/add" element={<Employee/>}></Route>
      </Routes>
    </>
  )
}

export default App
