'use client';

import React, { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';
import './global.css'
import { BsFillEyeFill, BsFillEyeSlashFill } from 'react-icons/bs';


export default function LoginPage() 
{
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  

  useEffect(() => 
  {

  }, [showPassword])
  

  const handleSubmit = async (e) => 
  {
    e.preventDefault()
    setError('')

    // console.log(`${process.env.URL}/api/auth/login`)
    console.log("In")
    const res = await axios.post(`${process.env.URL}/api/authenticate/login`, { email, password })
    console.log("Out")
    // console.log(res?.data?.data)
    // console.log(res?.data?.plus)
    // Save token in localStorage (or set via httpOnly cookie through a Next.js Route Handler)
    // localStorage.setItem('auth_token', data.token);
    // router.push('/dashboard');    


  };

  return (
    <div 
      className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: '#27973f', padding: '0px' }}
    >
      <div 
        className="row w-100 justify-content-center"
      >
        <div 
          className="col-12 col-sm-8 col-md-6 col-lg-4"
        >
          <div 
            className="card shadow px-4 px-md-5 py-5 rounded-3"
            style={{ marginTop: '-200px', backgroundColor: '#23913b', borderColor: '#a9a59f' }}
          >
            {/* Form */}
            <form 
              onSubmit={handleSubmit}
            >
              {/* Email Field */}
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
                  placeholder="name@example.com"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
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
                    href="/forgot-password" className="text-decoration-none small"
                    style={{ color: 'yellow' }}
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
                    placeholder="Click caret or type..."
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <span 
                    className="input-group-text bg-none border border-none px-4"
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
              <button 
                type="submit" 
                className="btn btn-lg w-100 fs-6 fw-semibold mb-3 py-3 text-white"
                style={{ backgroundColor: '#025f24' }}
              >
                Sign In
              </button>

            </form>

            {/* Footer */}
            <div 
              className="text-center mt-2"
            >
              <p 
                className="text-white small mb-0"
              >
                Don't have an account?{' '}
                <Link 
                  href="/signup" 
                  className="text-decoration-none fw-semibold"
                  style={{ color: 'yellow' }}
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
