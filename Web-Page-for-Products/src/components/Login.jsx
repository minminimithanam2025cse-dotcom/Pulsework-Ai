import React, { useState } from 'react'
import {useForm} from 'react-hook-form'
import {z} from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, Navigate } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
let schema = z.object({
    email:z.string().email("Invalid Email"),
    password:z.string().min(8,"Invalid Password").regex( /[A-Z]/, "Atleast One Uppercase Character").regex(/[0-9]{2}/, "Atleast two Numbers").regex(/[!@#$%^&*.]/, "Atleast One Special Character"),
})

function Login() {
    const [showPassword, setShowPassword] = useState(false);
     const navigate = useNavigate();
    
    let{
            register,
            handleSubmit,
            formState:{errors}
        }=useForm(
            {resolver:zodResolver(schema)}
        )
    
        function loginUser(data) {
            const registeredUser = JSON.parse(localStorage.getItem("userData"));

    if (!registeredUser) {
        const registeredUser = JSON.parse(localStorage.getItem("userData"));

        alert("No registered user found. Please Register First!")
        return
    }

    if (
        data.email === registeredUser.email &&
        data.password === registeredUser.password
    ) {
    
        navigate("/home");
    } 
    else {
        alert("Invalid Email or Password")
    }
}
  return (
    <>
    <h1>Login</h1>
    <div className='login-form'>
    <form onSubmit={handleSubmit(loginUser)}>

        <input type="email"  placeholder='Enter your Email' {...register("email")}/>
        <p>{errors.email?.message}</p>
        
        <div className="password-box">

    <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your Password"
        {...register("password")}
    
    />
     

    <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
    >
        {showPassword ? "🙈" : "👁️"}
    </button>

    </div>
    <p>{errors.password?.message}</p>
       

        <button type='submit' >Login</button>
        <h5>Don't have an account? Register</h5>
        <button><Link to="/register">Register</Link></button>

    </form>
    </div>
    </>
  )
}

export default Login