import React, { useRef } from 'react'
import './Login.css'

const Login = () => {
    const emailref = useRef()
    const nameref = useRef()
    const pwref = useRef()
    const dateref = useRef()

    const login =()=>{
        
        if(nameref.current.value === "" || emailref.current.value === "" || pwref.current.value === "" ||dateref.current.value === ""){
            alert("please fill all the details")
        }
        else{
            window.location.href = '/'
        }
    }

  return (
    <div className='login'>
        <div className="log">
            <input type="email" placeholder='Email' ref={emailref} />
            <input type="Password" placeholder='Password' ref={pwref}/>
            <input type="text" placeholder='User Name' ref={nameref} />
            <label htmlFor="Dob" className='dob'><input type="date" ref={dateref} />Date of Birth</label>
            <div className="remembe">
             <input type="checkbox" />
             <p>Remember me</p>

            </div>
            <button onClick={login}>Log in </button>
        </div>
    </div>
  )
}

export default Login
