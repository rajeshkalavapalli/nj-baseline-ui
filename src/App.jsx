import { useState } from 'react'
import Typography from '@mui/material/Typography';
import { Routes, Route } from "react-router";
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Homepage from './pages/HomePage';
import Education from './pages/Education';
import LearningCenter from './pages/LearningCenter';
import MedicalCamps from './pages/MedicalCamps';
import MonthlyPlan from './pages/MonthlyPlan';
import Reports from './pages/Reports';
import Survey from './pages/Survey';
import User from './pages/User';
import Village from './pages/Village';
import AuditTrail from './pages/AuditTrail';


function App() {
  

  return (
      <div>
        <div>
          <Routes>
            <Route  path='/' element={<Login/>}/>

            {/* Homepage is the frame: the sidebar stays, and these pages open beside it */}
            <Route element={<Homepage/>}>
              <Route path='/Dashboard' element={<Dashboard/>}/>
              <Route path='/Survey' element={<Survey/>}/>
              <Route path='/MonthlyPlan' element={<MonthlyPlan/>}/>
              <Route path='/MedicalCamps' element={<MedicalCamps/>}/>
              <Route path='/Education' element={<Education/>}/>
              <Route path='/LearningCenter' element={<LearningCenter/>}/>
              <Route path='/Reports' element={<Reports/>}/>
              <Route path='/AuditTrail' element={<AuditTrail/>}/>
              <Route path='/Village' element={<Village/>}/>
              <Route path='/Users' element={<User/>}/>
            </Route>
          </Routes>
        </div>
      </div>
  )
}

export default App
