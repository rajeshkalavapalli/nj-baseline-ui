import { useState } from 'react'
import Typography from '@mui/material/Typography';
import { Routes, Route } from "react-router";
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Homepage from './pages/HomePage';


function App() {
  

  return (
      <div>
        <div>
          <Routes>
            <Route  path='/' element={<Login/>}/>
            <Route path='/dashboard' element={<Dashboard/>}/>
            <Route path='/home' element={<Homepage/>}/>
          </Routes>
        </div>
      </div>
  )
}

export default App
