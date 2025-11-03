import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import NeonLoginPage from './components/Login'
import NeonRegisterPage from './components/Register';
import StudentDashboard from './components/StudentDashBoard';
import AdminDashboard from './components/AdminDashBoard';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<NeonLoginPage />} />
        <Route path="/register" element={<NeonRegisterPage />} />
        <Route path="/student" element={<StudentDashboard/>} />
        <Route path="/admin" element={<AdminDashboard/>} />
        {/* <Route path="/about" element={<About />} /> */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App


