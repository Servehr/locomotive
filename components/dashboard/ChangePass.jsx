"use client"

import Message from "@/app/shared/Message";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BeatLoader } from "react-spinners";


export default function ChangePass({ user }) 
{ 
   const PASSWORD_MESSAGE = 'Enter Password'
   const CONFIRM_PASSWORD_MESSAGE = 'Enter Confirm Password'  
   const CURRENT_PASSWORD_MESSAGE = 'Enter Current Password'  
    
   const [loading, setIsLoading] = useState(false)
    
   const [currentPassword, setCurrentPassword] = useState("")
   const [currentPasswordMessage, setCurrentPasswordMessage] = useState("")
    
   const [password, setPassword] = useState("")
   const [passwordMessage, setPasswordMessage] = useState("")
    
   const [confirmPassword, setConfirmPassword] = useState("")
   const [confirmPasswordMessage, setConfirmPasswordMessage] = useState("")
   const [matchError, setMatchError] = useState("")

   const [successStyle, setSuccessStyle] = useState('')
   const [successMsg, setSuccessMsg] = useState('')
     
   const [errMsgStyle, setErrMsgStyle] = useState('')
   const [validationMessage, setValidationMessage] = useState("")
   
   const [success, setSuccess] = useState(false);
      
   useEffect(() => 
   {
     setErrMsgStyle('py-2 text-danger fw-bold rounded-3') 
     setSuccessStyle('py-23 text-success mb-3 fw-bold rounded-3')   
   }, []) 

  useEffect(() => 
  {
    setCurrentPassword("")
    setPassword("")
    setConfirmPassword("")
    setTimeout(() => {
      setSuccess(false)
    }, 4000)
  }, [success])   

   const ChangePasswordForUser = async ( ) => 
   {
     setIsLoading(true)
     const checkFields = allFields()  
     if(checkFields === 'valid')
     {
       let ApiUrl = `/api/auth/change-password`
       const result = await fetch(`${process.env.URL}${ApiUrl}`, {
         method: 'PUT',
         headers: {
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${user}`,
           'Accept': 'application/json'
         },
         body: JSON.stringify({ password: password, confirm_password: confirmPassword, current_password: currentPassword })
       });

        if (!result.ok) 
        {           
          if(result?.status === 403)
          {
            const response = await result.json()
            toast.error(response?.message)
            setValidationMessage(response?.message)
          }
          // throw new Error(`HTTP error! status: ${result.status}`);
          setIsLoading(false)
          return false
        }
        
        if(result?.status === 200)
        {
          setValidationMessage("")
          const response = await result.json()
          setSuccess(true)
          toast.success(response?.message);
          setIsLoading(false);
          return false;  
        }
         
     }  else {
         setIsLoading(false)    
         setValidationMessage('')       
         setTimeout(() => {
           setValidationMessage('')
         }, 5000)
     } 
   }    

   const allFields = () =>
   {
     let validity = 'valid'      
     if(currentPassword === ""){ setCurrentPasswordMessage(CURRENT_PASSWORD_MESSAGE); validity = 'invalid' }
     if(password === ""){ setPasswordMessage(PASSWORD_MESSAGE); validity = 'invalid' }
     if(confirmPassword === ""){ setConfirmPasswordMessage(CONFIRM_PASSWORD_MESSAGE); validity = 'invalid' }
     if(password != confirmPassword){ setMatchError("New password do not match"); validity = 'invalid' }
     return validity
   }   

  return (
    <div 
      className="container"
    >
      <div 
        className="row"
      >
        <div 
          className="col-md-12"
        >
          <div 
            className="content-area"
            style={{ padding: '20px 5px 40px 2px' }}
          >
            <main 
              id="main" className="main-content shadow"
            >
              <div 
                className="tfcl-dashboard"
              >                
                <div 
                  className="tfcl-add-listing profile-inner"
                >
                  <h4>Change passwords</h4>
                  
                  { success && <Message size="14px" msg={'Password Successfully Changed'} status={'p-3 fw-bold text-success mt-3 rounded-3 mb-2 border border-success'} color='red' /> }
                  { validationMessage && <Message msg={validationMessage} status={errMsgStyle} customStyle={'fs-6 mt-3'} />  }

                  {/* <div  
                    className='w-full d-flex gap-10 md:mb-3 pt-4'
                  > 
                    { validationMessage && <Message msg={validationMessage} status={errMsgStyle} />  }
                    { successMsg && <Message msg={successMsg} status={successStyle} />  }
                  </div> */}

                  <div 
                    className="mt-5"
                  >
                    <div className="form-group">
                      <label 
                        htmlFor="listing_title"
                      >
                        Current password
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        name="listing_title"
                        placeholder="New password"
                        value={currentPassword}
                        style={{ border: '2px solid #e9ebf1' }}
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setCurrentPassword(value)
                          setCurrentPasswordMessage("")
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setCurrentPasswordMessage(CURRENT_PASSWORD_MESSAGE)
                          }
                        }}                        
                      />
                      { currentPasswordMessage && <Message msg={currentPasswordMessage} status={errMsgStyle} /> }
                    </div>

                    <div className="form-group">
                      <label 
                        htmlFor="listing_title"
                      >
                        New password
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        name="listing_title"
                        placeholder="New password"
                        value={password}
                        style={{ border: '2px solid #e9ebf1' }}
                        onChange={(e) => 
                        {
                          let value= e.target.value
                          setPassword(value)
                          setPasswordMessage("")
                          setMatchError("")
                        }}
                        onBlur={(e) => 
                        {
                          let value= e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setPasswordMessage(CONFIRM_PASSWORD_MESSAGE)
                          }
                        }}                        
                      />
                      { passwordMessage && <Message msg={passwordMessage} status={errMsgStyle} /> }
                    </div>
                    
                    <div 
                      className="form-group"
                    >
                      <label 
                        htmlFor="listing_title"
                      >
                        Confirm password
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        name="listing_title"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        style={{ border: '2px solid #e9ebf1' }}
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setConfirmPassword(value)
                          setConfirmPasswordMessage("")
                          setMatchError("")
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setConfirmPasswordMessage(CONFIRM_PASSWORD_MESSAGE)
                          }
                        }}                        
                      />
                      { confirmPasswordMessage && <Message msg={confirmPasswordMessage} status={errMsgStyle} /> }
                    </div>
        
                    <div 
                      className="mb-2 mt-5"
                    >
                      { matchError && <Message msg={matchError} status={errMsgStyle} /> }
                    </div>

                    <div 
                      className="bg-primary px-3 py-3 text-white rounded-2 cursor-pointer"
                      style={{ width: 'fit-content' }}
                      onClick={ChangePasswordForUser}
                    >
                      {/* <button className="btn btn-primary">Change password</button> */}
                      { loading ? <BeatLoader size={10} color="white" className="" /> : "Update Passward"}
                    </div>

                    
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
