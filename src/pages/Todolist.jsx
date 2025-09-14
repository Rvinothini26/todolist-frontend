import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { baseUrl } from "../api"
import Navbar from "../components/Navbar"
function Todolist() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState({ title: "" })

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }
  const fetchTodos = async () => {

    const res = await axios.get(`${baseUrl}/todo`);
    setTodos(res.data);

    console.log(todos)
  }

  useEffect(() => {
    fetchTodos();

  }, []);
  console.log(todos);

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token")
      await axios.post(`${baseUrl}/todo`, input, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("task Add")
      setInput({ title: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token")
    await axios.delete(`${baseUrl}/todo/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

  };

  return (
    <div>
      <Navbar />
      <div className='min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-emerald-400'>
        <div className='bg-white shadowlg rounded-3xl p-16'>
          <h2 className=' text-3xl font-bold text-center text-gray-900 mb-6'>Todo List</h2>
          <div className='mb-4 flex'>

            <input type='text' placeholder="Add new todo " name="title" value={input.title} onChange={handleChange} className='flex-grow px-3 py-2 border rounded-l-lg focus:outline-none
      focus:ring-2 focus:ring-blue-500 '/>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600" onClick={handleSubmit}>Add</button>

            <ul>
              {Array.isArray(todos) && todos.map((todo) => (
                <li key={todo._id}>{todo.title}
                  <button onClick={() => handleDelete(todo._id)}>delete</button>
                </li>

              ))}
            </ul>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Todolist
