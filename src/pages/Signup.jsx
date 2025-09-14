import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { baseUrl } from '../api';
function Signup() {
  const [form ,setForm]=useState({
    username:"",
    email:"",
    password:"",
    role:""
  });
  const navigate=useNavigate();
  const handleChange=(e)=>{
    setForm({...form, [e.target.name]:e.target.value})
  }
  const handleSubmit=async(e)=>
  {
    e.preventDefault();
 
    await axios.post(`${baseUrl}/user/register`,form);
    navigate("/");
  }

  return (
    <div className='p-6 max-w-sm mx-auto mt-20 bg-gray-100 rounded-lg shadow-md'>
<h2 className='text-xl font-bold mb-4'>Signup form</h2>
<form onSubmit={handleSubmit} className='space-y-4'>
    <label htmlFor=''>User Name</label>
  <input name="username" type="text" onChange={handleChange} className='border px-3 w-full  rounded-md focus:ring-2 focus:ring-blue-500 outline-none '/>
   <label htmlFor=''>Email</label>
    <input name="email" type="email" onChange={handleChange}  className='border px-3 w-full rounded-md focus:ring-2 focus:ring-blue-500 outline-none'/>
      <label htmlFor=''>Password</label>
      <input name="password" type="password" onChange={handleChange}   className='border px-3 w-full rounded-md focus:ring-2 focus:ring-blue-500 outline-none'/>
      <label htmlFor=''>Role</label>
      <select name="role"  onChange={handleChange}  className='border px-3 w-full rounded-md focus:ring-2 focus:ring-blue-500 outline-none'>
        <option value="">--Select your role --</option>
        <option value="manager">Manager</option>
        <option value="staff">Staff</option>
      </select> <br/>

      <button type='submit' className='bg-blue-500 text-white rounded px-3 py-1 mb-4'>Signup</button>
</form>
<p className='text-sm font-semibold'>Already have an account<Link className="text-blue-500 font-bold" to="/">Login</Link></p>
    </div>
  )
}

export default Signup
