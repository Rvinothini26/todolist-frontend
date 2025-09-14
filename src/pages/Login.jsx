import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { baseUrl } from '../api';
import {jwtDecode} from "jwt-decode";
function Login() {
    const [form,setForm]=useState({
        email:"",
        password:""
    });
    const [error,setError]=useState("");
    const navigate=useNavigate();
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    //Login APIcall
    const handleSubmit=async (e)=>
    {
e.preventDefault();
try{
    //http://localhost:8080/api/users/login
    const res=await axios.post(`${baseUrl}/user/login`,form);
localStorage.setItem("token", res.data.token);
const decoded=jwtDecode(res.data.token);
//navigate("/home");
if(decoded.role === "staff" || decoded.role === "manager" ){
    navigate("/todolist")
}
}catch(err){
    setError("invalid credentials");
}
    }
  return (
    <div className='p-6 max-w-sm mx-auto bg-gray-100 mt-20 rounded-lg'>
   <h2 className='text-xl font-bold mb-4 '>Login Form</h2>
   <form onSubmit={handleSubmit} className='space-y-4'>
    <input name='email' onChange={handleChange} className='border px-3'type="email" placeholder='Email'/>
    <input name='password' onChange={handleChange} className='border px-3' type="password" placeholder='Password'/><br/>
    {error && <p className='text-red-500 text-sm font-semibold'>{error}</p>}
    <button type='submit' className='bg-blue-500 text-white px-3 py-1 mb-4 rounded'>Login</button>
   </form>
   <p className='text-sm font-semibold'>Don't have an account ? <Link className="text-blue-500 font-bold" to="/register">Signup</Link></p>
    </div>
  )
}

export default Login
