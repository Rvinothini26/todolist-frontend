import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Todolist from './pages/Todolist'
import ProtectedRoutes from './components/ProtectedRoutes'
function App() {
  return (
    <>
      <Routes>
       <Route path='/' element={<Login/>}/>
  <Route path='/register' element={<Signup/>}/>
  <Route path='/todolist' element={<ProtectedRoutes><Todolist/></ProtectedRoutes>}/>
      </Routes>
    </>
  )
}

export default App
