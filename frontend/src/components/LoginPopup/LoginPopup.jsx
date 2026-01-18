import React, { useState, useContext } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const LoginPopup = ({setShowLogin}) => {

    const [currState, setCurrState] = useState("Login")
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    
    const { loginUser, registerUser } = useContext(StoreContext)

    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData(data => ({...data, [name]: value}))
    }

    const onLogin = async (e) => {
        e.preventDefault()
        setError("")
        setLoading(true)
        
        try {
            if (currState === "Login") {
                await loginUser(data.email, data.password)
            } else {
                await registerUser(data.name, data.email, data.password)
            }
            setShowLogin(false)
        } catch (err) {
            setError(err.response?.data?.message || err.message || "An error occurred")
        } finally {
            setLoading(false)
        }
    }

  return (
    <div className='login-popup'>
      <form className="login-popup-container" onSubmit={onLogin}>
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={()=> setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        {error && <p style={{color: 'red', marginBottom: '10px'}}>{error}</p>}
        <div className="login-popup-inputs">
            {currState==="Login" ? <></> : <input type='text' name='name' value={data.name} onChange={onChangeHandler} placeholder='Your name' required/>}
            <input type="email" name='email' value={data.email} onChange={onChangeHandler} placeholder='Your email' required/>
            <input type='password' name='password' value={data.password} onChange={onChangeHandler} placeholder='password' required/>
        </div>
        <button disabled={loading}>{loading ? "Loading..." : (currState==="Sign Up" ? "Create account" : "Login")}</button>
        <div className="login-popup-condition">
            <input type='checkbox' required/>
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
        {currState === 'Login' 
        ? <p>Create a new account? <span onClick={()=>{setCurrState("Sign Up"); setError("")}}>Click here</span></p>
        : <p>Already have an account? <span onClick={()=>{setCurrState("Login"); setError("")}}>Login here</span></p>
        }
      </form>
    </div>
  )
}

export default LoginPopup