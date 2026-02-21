
import { Link } from 'react-router-dom';
import './App.css'

function App() {
const API_URL = import.meta.env.VITE_API_URL;

  const handleSumbit=(e)=>{
    e.preventDefault(); //ignore page reload
    const formData =e.target;
    const name=formData.name.value;
    const email=formData.email.value;
    const info ={
      name,email
    }
    //post user Data
    fetch(`${API_URL}/user`,{
      method:'POST',
      headers:{
        'Content-type':'application/json'
      }
      ,
       credentials: 'include', //store & send the cookie
      body:JSON.stringify(info)
    })
    .then((res)=>res.json())
    .then((data)=>localStorage.setItem('token',data.token)) //all is ok then stor the token in localStorage

    formData.reset() //when submit the button then reset the form
  }

  return (
    <>
    
      <form
        onSubmit={handleSumbit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Contact Form
        </h2>

        {/* Name Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
     
            required
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Email Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
          
            required
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>

       <Link
         to={'/user'}
          className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          All user
        </Link>
    </>
  )
}

export default App
