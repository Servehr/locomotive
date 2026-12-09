import React from 'react'

export default function loading() 
{

  return (
            <div 
              className="d-flex justify-content-center align-items-center vh-100 fixed-top" 
              id="loading-overlay" 
              style={{ zIndex: 2000, backgroundColor: '#27973f' }}
            >
              <div 
                className="spinner-border" 
                role="status" 
                style={{ width: '3rem', height: '3rem', color: 'white' }}
              >
              </div>
            </div>
  )
  
}
