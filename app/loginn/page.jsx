'use client';

import React, { useState, FormEvent } from 'react';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => 
  {
    e.preventDefault();
    
    // Process authentication payload here
    console.log({ email, password, rememberMe });
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
          <div className="card shadow-sm border-0 p-5 bg-white rounded-3 mt-4">
            
            {/* Form */}
            <form onSubmit={handleSubmit}>
              
              {/* Email Field */}
              <div className="mb-3">
                <label htmlFor="emailInput" className="form-label text-secondary small fw-semibold">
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
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label htmlFor="passwordInput" className="form-label text-secondary small fw-semibold mb-0">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-decoration-none small text-primary">
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  className="form-control form-control-lg fs-6"
                  id="passwordInput"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Remember Me Checkbox */}
              <div className="mb-4 form-check d-flex align-items-center">
                <input
                  type="checkbox"
                  className="form-check-input mt-0 me-2"
                  id="rememberMeCheck"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label className="form-check-label text-muted small" htmlFor="rememberMeCheck">
                  Remember me on this device
                </label>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-primary btn-lg w-100 fs-6 fw-semibold mb-3 py-2.5">
                Sign In
              </button>

            </form>

            {/* Footer */}
            <div className="text-center mt-2">
              <p className="text-muted small mb-0">
                Don't have an account?{' '}
                <Link href="/signup" className="text-decoration-none fw-semibold text-primary">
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
