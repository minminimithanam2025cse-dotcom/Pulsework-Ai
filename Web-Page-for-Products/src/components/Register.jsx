import React from 'react'
import Header from './Header'
import {useForm} from 'react-hook-form'
import {z} from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
let schema = z.object({
    name:z.string().min(3, "Min Char should be 3"),
    email:z.string().email("Enter a valid Email"),
    password:z.string().min(8,"Atleast 8 Characters").regex( /[A-Z]/, "Atleast One Uppercase Character").regex(/[0-9]{2}/, "Atleast two Numbers").regex(/[!@#$%^&*.]/, "Atleast One Special Character"),
    age:z.coerce.number().min(18, "Age must be at least 18").max(60, "Age must be below 60"),
    mobile:z.string().min(10, "Maximum 10 characters").regex(/[6-9][0-9]{9}/, "Enter valid Mobile number")
    
})

function Register() {
    const navigate = useNavigate();
    
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm(
        {resolver:zodResolver(schema)}
    )

    function registerUser(data){
        console.log(data)
        let users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(data);
        localStorage.setItem("users", JSON.stringify(users));
       
        navigate("/")
    }
  return (
    <>
    <h1>Register</h1>
    <div className='reg-cont'>
    <form onSubmit={handleSubmit(registerUser)}>

        <h2>Create Account</h2>
        
        <input type='text' placeholder='Enter Your Name' {...register("name")}/>
        <p>{errors.name?.message}</p>
       
      
        <input type="email"  placeholder='Enter your Email' {...register("email")}/>
        <p>{errors.email?.message}</p>
        
        <input type="password" placeholder='Enter your Password' {...register("password")}/>
        <p>{errors.password?.message}</p>

        <input type="text" placeholder='Enter your Age' {...register("age")}/>
        <p>{errors.age?.message}</p>

        <input type="text" placeholder='Enter your Mobile number' {...register("mobile")}/>
        <p>{errors.mobile?.message}</p>
    
        <button type='submit'>Submit</button>
        <h5>Already have an account? Login</h5>
         <h4><Link to={"/"}>Login</Link></h4>
        

    </form>
    </div>
    </>
  )
}

export default Register