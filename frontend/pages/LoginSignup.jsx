import React from 'react'
import "./css/LoginSignup.css"
import { useState } from 'react'

const LoginSignup = () => {

  const [state,setState]=useState("Login")


  return (
    <div className='loginsignup'>
    <div className='loginsignup-container'>
      <h1>{state}</h1>
      <div className='loginsignup-fields'>
       {state==="Sign up"?<input type='text' placeholder='Your Name'/>:<></>} 
        <input type='email' placeholder='Email Address'/>
        <input type='password' placeholder='Password'/>
      </div>
      <button>Continue</button>
      <p className='loginsignup-login'>Already have an account ? <span>Login here</span></p>
            <p className='loginsignup-login'>Create  an account ? <span>Click here</span></p>

      <div className='loginsignup-agree'>
        <input type='checkbox' name='' id=''/>
        <p>By continuing, i agree to the term of use and privacy policy</p>
      </div>
    </div>
      
    </div>
  )
}

export default LoginSignup
