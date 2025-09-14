import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
function Navbar() {
    const [username ,setUsername]=useState("");
    const navigate=useNavigate();
    const handleLogout=()=>{
        localStorage.removeItem("token");
        navigate("/");
    }
    useEffect(()=>{
        const token=localStorage.getItem("token");
        if(!token){
            navigate("/");
            return;
        }
        try{
            const decoded=jwtDecode(token);
            console.log(decoded);
            setUsername(decoded.username);

        }catch(err){
            console.error(err);
        }
    },[navigate])
  return (
    < div>
        <nav className='flex justify-between p-4 bg-gray-800 text-white'>
            <h1 className='font-bold'>Dashboard</h1>
        
      <div className='flex gap-4 items-center'>
        <p className='font-semibold'>Hi, {username} </p>
        <button onClick={handleLogout} className='border border-red-500 cursor-pointer px-4 py-1 rounded-lg text-xs font-semibold text-red-500'>Logout</button>
      </div>
      
</nav>
    </div>
  )
}

export default Navbar
