'use client';

import React, { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import './login.css'
import axios from 'axios';
import { BsFillEyeFill, BsFillEyeSlashFill } from 'react-icons/bs';
import { useStore } from '@/state/store';
import { BeatLoader } from 'react-spinners';
import Message from '@/app/shared/Message';


export default function AccessPage() 
{
  const userInfo = useStore((state) => state)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState("")
  const [emailMessage, setEmailMessage] = useState("")
  const [passwordMessage, setPasswordMessage] = useState("")
  const [errMsgStyle, setErrMsgStyle] = useState('')
  const [errorMessage, setErrorMessage] = useState("")
  const [isValid, setIsValid] = useState(false)

  const router = useRouter()

  const EMAIL_MESSAGE = 'Enter Email'
  const PASSWORD_MESSAGE = 'Enter Password'
  

  useEffect(() => 
  {
    setErrMsgStyle('text-alert py-1')
    setTimeout(() => 
    {
        
    }, 10000)
  }, [])

  useEffect(() => 
  {

  }, [showPassword])

  useEffect(() => {

  }, [loading])  

  useEffect(() => {

  }, [isValid])  
    

  const handleSubmit = async (e) => 
  {
    setLoading(true)
    const checkFields = allFields()
    if(checkFields === 'valid')
    {             
      try {
        const res = await fetch('/api/authenticate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json()
        
        if (data.status === 200) 
        {
          userInfo.setFirstname(data?.user?.user?.firstname)
          userInfo.setSurname(data?.user?.user?.surname)
          userInfo.setPhone(data?.user?.user?.phone_number)
          userInfo.setEmail(data?.user?.user?.email)
          userInfo.setPassport(data?.user?.user?.passport)
          userInfo.setMode(data?.user?.user?.type)
          router.push('/');
        } else {
          setLoading(false)
          setErrorMessage(data.message || 'Something went wrong');
        }
      } catch (error) {
        setErrorMessage('Network error occurred.');
      } 
    } else {
       setIsValid(true)
       setLoading(false)
    }

  }


    
  

  const allFields = () =>
  {
    let validity = 'valid'      
    if(email === ""){ setEmailMessage(EMAIL_MESSAGE); validity = 'invalid' }
    if(password === ""){ setPasswordMessage(PASSWORD_MESSAGE); validity = 'invalid' }
    return validity
  } 

  return (
    <div 
      className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: '#27973f', padding: '0px', paddingBottom: '140px' }}
    >
      <div 
        className="row w-100 justify-content-center"
      >
        <div 
          className="col-12 col-sm-8 col-md-6 col-lg-4"
        >
          <div 
            className="card shadow px-4 px-md-5 py-5 rounded-3"
            style={{ marginTop: '0px', backgroundColor: '#23913b', borderColor: '#a9a59f' }}
          >
            {/* Form */}
            <div 
                className="mb-3 d-flex justify-content-center align-items-center"
              >
                <Link href={`/`}
                   style={{ cursor: 'pointer' }}
                >
                  <Image
                    className="lazyload img-none"
                    data-src="/logo.png"
                    alt=""
                    width={180}
                    height={40}
                    src="/logo.png"
                  />
                </Link>                
              </div>
              {/* Email Field */}
              <div className="mb-3">
                <label 
                  htmlFor="emailInput" 
                  className="form-label text-white small fw-semibold"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg fs-6"
                  id="emailInput"
                  placeholder=""
                  autoComplete="off"
                  value={email}
                  onChange={(e) => 
                  {
                    let value = e.target.value
                    setEmail(value)
                    setIsValid(false)
                    setEmailMessage("")
                  }}
                  onBlur={(e) => 
                  {
                    let value = e.target.value
                    if(value === "" || value === undefined || value === null)
                    {
                      setIsValid(false)
                      setEmailMessage(EMAIL_MESSAGE)
                    }
                  }}
                  
                  style={{ borderColor: isValid ? 'red' : '', borderWidth: isValid ? '1px' : '' }}
                />
              <span style={{ color: 'yellow' }}>
                { emailMessage && <Message msg={emailMessage} status={errMsgStyle} /> }
              </span>
              </div>

              {/* Password Field */}
              <div 
                className="mb-3"
              >
                <div 
                  className="d-flex justify-content-between align-items-center mb-1"
                >
                  <label 
                    htmlFor="passwordInput" 
                    className="form-label text-white small fw-semibold mb-0"
                  >
                    Password
                  </label>
                  <Link 
                    href="/forgot" className="text-decoration-none small forgetPasswordInRegister"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div 
                  className="input-group"
                >
                  <input 
                    type={ showPassword ? 'text': 'password' } 
                    className="form-control" id="customInput" 
                    placeholder=""
                    autoComplete='off'
                    onChange={(e) => 
                    {
                      let value = e.target.value
                      if(value === "" || value === undefined || value === null)
                      {
                        setPasswordMessage(PASSWORD_MESSAGE)
                      } else {
                         setPassword(value)
                         setPasswordMessage("")
                      }
                    }}
                    onBlur={(e) => 
                    {
                      let value = e.target.value
                      if(value === "" || value === undefined || value === null)
                      {
                        setPasswordMessage(PASSWORD_MESSAGE)
                      }
                    }}
                    style={{ borderColor: isValid ? 'red' : '', borderWidth: isValid ? '1px' : '' }}
                  />
                  <span 
                    className="input-group-text bg-none border border-none px-4 cursor-pointer"
                  >
                    { showPassword && <BsFillEyeSlashFill onClick={() => { setShowPassword(false) }} /> }
                    { !showPassword && <BsFillEyeFill onClick={() => { setShowPassword(true) }} /> }
                  </span>
                </div>

                {/* <input
                  type="password"
                  className="form-control form-control-lg fs-6"
                  id="passwordInput"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                /> */}
                <span style={{ color: 'yellow' }}>
                  { passwordMessage && <Message msg={passwordMessage} status={errMsgStyle} /> }
                </span>
              </div>

              {/* Remember Me Checkbox */}
              {/* <div 
                className="mb-4 form-check d-flex align-items-center"
              >
                <input
                  type="checkbox"
                  className="form-check-input mt-0 me-2"
                  id="rememberMeCheck"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label 
                  className="form-check-label text-white small" 
                  htmlFor="rememberMeCheck"
                >
                  Remember me on this device
                </label>
              </div> */}

              {/* Submit Button */}
              <div 
                className="w-100 fs-6 fw-semibold mb-3 py-4 text-white hoverLogin rounded-3 flex justify-content-center align-content-center cursor-pointer"
                onClick={
                  () => {
                     handleSubmit()
                  }
                }
              >
                { loading ? <BeatLoader size={10} color="white" className="" /> : "Login"}
              </div>
              { 
                errorMessage && 
                <div 
                  className='w-100 flex justify-content-center align-content-center bg-white border border-white ps-3 py-2 rounded-3 mb-3'
                  style={{ fontSize: '13px', color: 'red' }}
                >
                  <Message msg={errorMessage} status={errMsgStyle} color='red' size='12px' />
                </div>
              }


            {/* Footer */}
            <div 
              className="text-center mt-2"
            >
              <p 
                className="text-white small mb-0"
              >
                Don't have an account?{' '}
                <Link 
                  href="/register" 
                  className="text-decoration-none fw-semibold register"
                >
                  Sign up
                </Link>
              </p>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
}
