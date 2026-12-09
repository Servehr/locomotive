'use client';

import React, { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SingleImageUpload from '@/app/shared/SingleImageUpload';
import { BsFillEyeFill, BsFillEyeSlashFill } from 'react-icons/bs';
import './index.css'
import Image from 'next/image';
import Link from 'next/link';
import Message from '@/app/shared/Message';
import { useStore } from '@/state/store';
import { BeatLoader } from 'react-spinners';



export default function AccessPage() 
{
  const router = useRouter()
  const userInfo = useStore((state) => state)
  
  const FIRST_NAME_MESSAGE = 'Enter Firstname'
  const SURNAME_MESSAGE = 'Enter Surname'
  const EMAIL_MESSAGE = 'Enter Email'
  const PHONE_NUMBER_MESSAGE = 'Enter Phone Number'
  const PASSWORD_MESSAGE = 'Enter Password'
  const CONFIRM_PASSWORD_MESSAGE = 'Enter Confirm Password' 
  const COMPANY_NAME_MESSAGE = 'Enter Company Name'
  const COMPANY_ADDRESS_MESSAGE = 'Enter Company Address'
  const RC_NUMBER_MESSAGE = 'Enter RC Number'   
  const PASSPORT_PHOTOGRAPH = 'Kindly upload an image'   

  const ERROR_MESSAGE = 'Attend to all fields'
  const [isValid, setIsValid] = useState(false)

  const [loading, setLoading] = useState(false)

  const [firstname, setFirstname] = useState("")
  const [firstnameMessage, setFirstnameMessage] = useState("")

  const [surname, setSurname] = useState("")
  const [surnameMessage, setSurnameMessage] = useState("")

  const [email, setEmail] = useState("")
  const [emailMessage, setEmailMessage] = useState("")

  const [phone, setPhone] = useState("")
  const [phoneMessage, setPhoneMessage] = useState("")

  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState("")

  const [confirmPassword, setConfirmPassword] = useState("")
  const [confirmPasswordMessage, setConfirmPasswordMessage] = useState("")
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [matchError, setMatchError] = useState("")
  const [passwordType, setPasswordType] = useState("password")
  const [confirmPasswordType, setConfirmPasswordType] = useState("password")

  const [passwordConfirmMessage, setPasswordConfirmMessage] = useState("")

  const [companyName, setCompanyName] = useState('')
  const [companyNameMessage, setCompanyNameMessage] = useState("")
      
  const [mode, setMode] = useState('')

  const [companyAddress, setCompanyAddress] = useState('')
  const [companyAddressMessage, setCompanyAddressMessage] = useState("")
    
  const [rcNumber, setRcNumber] = useState('')
  const [rcNumberMessage, setRcNumberMessage] = useState("")
   
  const [errMsgStyle, setErrMsgStyle] = useState('')
  const [errorMessage, setErrorMessage] = useState("")
  
  const [responseMsg, setResponseMsg] = useState("")
  const [passport, setPassport] = useState("")
  const [passportMessage, setPassportMessage] = useState(false)

  const [nothing, setNothing] = useState(false)
  

  useEffect(() => 
  {

  }, [showPassword, mode, passportMessage])

  const userType = ['Member', 'Dealer', 'Affiliate']
    

  const handleSubmit = async () => 
  {
    setLoading(true)
    const checkFields = allFields()
    if(checkFields === 0)
    {
      let urlPath = ''

      if(mode.toLowerCase() === 'member'){ urlPath = '/api/auth/signup-member' }
      if(mode.toLowerCase() === 'affiliate'){ urlPath = '/api/auth/signup-affiliate' }
      if(mode.toLowerCase() === 'dealer'){ urlPath = '/api/auth/signup-dealer' }

      const userData = { 
                      firstname: userInfo.getFirstname(), 
                      surname: userInfo.getSurname(), 
                      phone: userInfo.getPhone(), 
                      email: userInfo.getEmail(),
                      password: password,
                      company_name: userInfo.getCompanyName(),
                      rc_number: userInfo.getRcNumber(),
                      company_address: userInfo.getCompanyAddress(),
                      passport: passport
                   }
      try {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userData, urlPath })
        });

        const data = await res.json()
        
        if (data.status === 200) 
        {
          // console.log(data)
          router.push('/login');
        } else {
          setResponseMsg(data.message || 'Something went wrong');
        }
      } catch (error) {
        setResponseMsg('Network error occurred.');
      }
    }  else {
      setLoading(false)
    }
  };
  
  const validateEmail = () => 
  {
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let isValid = userInfo.getEmail().match(regex);
    if(isValid)
    {
        return true
    } else {
        return false
    }
  }

  const allFields = () =>
  {
    let validity = 0
    if(userInfo.getFirstname() === ""){ setFirstnameMessage(FIRST_NAME_MESSAGE); validity = 1 + validity }      
    if(userInfo.getSurname() === ""){ setSurnameMessage(SURNAME_MESSAGE); validity = 1 + validity }
    if(userInfo.getEmail() === ""){ setEmailMessage(EMAIL_MESSAGE); validity = 1 + validity }
    if(!validateEmail()){ setEmailMessage("Provide a valid email"); validity = 1 + validity }
    if(userInfo.getPhone() === ""){ setPhoneMessage(PHONE_NUMBER_MESSAGE); validity = 1 + validity }
    if(password?.length === 0){ setPasswordMessage(PASSWORD_MESSAGE); validity = 1 + validity }
    if(confirmPassword?.length === 0){ setConfirmPasswordMessage(CONFIRM_PASSWORD_MESSAGE); validity = 1 + validity }
    if(password && confirmPassword)
    { 
      if(password != confirmPassword)
      { 
        setPasswordMessage("Password do not match"); 
        setConfirmPasswordMessage("Password do not match"); 
        validity = 1 + validity
      }
    }
    if(confirmPassword?.length > 0 && confirmPassword?.length < 8)
    {         
      setConfirmPasswordMessage("Minimum password length is 8");
      validity = 1 + validity
    }
    if(userInfo.getCompanyName() === ""){ setCompanyNameMessage(COMPANY_NAME_MESSAGE); validity = 1 + validity }
    if(userInfo.getCompanyAddress() === ""){ setCompanyAddressMessage(COMPANY_ADDRESS_MESSAGE); validity = 1 + validity }
    // if(mode === 'dealer')
    // {
    //   if(userInfo.getRcNumber() === ""){ setRcNumberMessage(RC_NUMBER_MESSAGE); validity = 1 + validity }
    // }

    if(!passport){ setPassportMessage(PASSPORT_PHOTOGRAPH); validity = 1 + validity }
    return validity
  }  

  return (
     <>
      <div 
        className="container-fluid g-0"
      >
        <div 
          className="row g-0 vh-100"
        >

           <div 
             className='col-md-6 text-white d-flex align-items-center justify-content-center p-4 position-relative'
             style={{ backgroundImage: 'url("/luxury.jpg")', backgroundSize: 'cover', backgroundRepeat: 'no-repeat', height: 'auto' }}
           >
             <div className='px-3 py-2 px-md-4 py-md-3 bg-white rounded-pill'>
                <Link 
                  href={`/`}
                >
                  <Image
                    className="lazyload img-none"
                    data-src="/logo.png"
                    alt=""
                    width={140}
                    height={40}
                    src="/logo.png"
                  />
                 </Link>
             </div>
           </div> 

           <div 
             className='col-md-6 text-dark d-flex align-items-center justify-content-center pt-5 pb-5 px-3 px-md-5 border border-2 shadow'
             style={{ backgroundColor: '#dae1de' }}
           >
             <div className='d-md-block p-0 p-md-4' style={{ marginTop: '-20px' }}>
                <h2 className="fw-bold px-1 px-md-4" style={{ marginBottom: '30px', marginLeft: '-4px' }}>Create an Account</h2>
          
                <div className="row gx-4 gy-3 px-1 px-md-4" noValidate>
                  {/* <!-- Row 1: Two Columns --> */}
                  <div className="col-md-6">
                    <label htmlFor="firstName" className="form-label">First Name</label>
                    <input type="text" className="form-control" id="firstName" placeholder=""
                        defaultValue={userInfo.getFirstname()} 
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setFirstname(value)
                          setFirstnameMessage("")
                          userInfo.setFirstname(value)
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setFirstnameMessage(FIRST_NAME_MESSAGE)
                          }
                        }}                    
                    />
                    { firstnameMessage && <Message msg={firstnameMessage} status={errMsgStyle} color='red' /> }
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="lastName" className="form-label">Last Name</label>
                    <input type="text" className="form-control" id="lastName" placeholder="" 
                        defaultValue={userInfo.getSurname()}
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setSurname(value)
                          setSurnameMessage("")
                          userInfo.setSurname(value)
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setSurnameMessage(SURNAME_MESSAGE)
                          }
                        }}                    
                    />
                    { surnameMessage && <Message msg={surnameMessage} status={errMsgStyle} color='red' /> }
                  </div>

                  {/* <!-- Row 2: Two Columns --> */}
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input type="email" className="form-control" id="email" placeholder=""
                        defaultValue={userInfo.getEmail()}
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setEmail(value)
                          setEmailMessage("")
                          userInfo.setEmail(value)
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setEmailMessage(EMAIL_MESSAGE)
                          }
                          if(!validateEmail())
                          {
                            setEmailMessage("Provide a valid email")
                          }
                        }}
                    />
                    { emailMessage && <Message msg={emailMessage} status={errMsgStyle} color='red' /> }
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input type="tel" className="form-control" id="phone" placeholder="" 
                        defaultValue={userInfo.getPhone()}
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setPhone(value)
                          setPhoneMessage("")
                          userInfo.setPhone(value)
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setPhoneMessage(PHONE_NUMBER_MESSAGE)
                          }
                        }}                    
                    />
                    { phoneMessage && <Message msg={phoneMessage} status={errMsgStyle} color='red' /> }
                  </div>

                  {/* <!-- Row 3: Two Columns --> */}
                  <div className="col-md-6">
                    <label htmlFor="confirmPassword" className="form-label">Password</label>
                    <div className='input-group'>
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
                    { passwordMessage && <Message msg={passwordMessage} status={errMsgStyle} color='red' /> }
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <div className='input-group'>
                      <input 
                        type={ showConfirmPassword ? 'text': 'password' } 
                        className="form-control" id="customInput" 
                        placeholder=""
                        autoComplete='off'
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setConfirmPasswordMessage(CONFIRM_PASSWORD_MESSAGE)
                          } else {
                            setConfirmPassword(value)
                            setConfirmPasswordMessage("")
                          }
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setConfirmPasswordMessage(CONFIRM_PASSWORD_MESSAGE)
                          }
                        }}
                        style={{ borderColor: isValid ? 'red' : '', borderWidth: isValid ? '1px' : '' }}
                      />
                      <span 
                        className="input-group-text bg-none border border-none px-4 cursor-pointer"
                      >
                        { showConfirmPassword && <BsFillEyeSlashFill onClick={() => { setShowConfirmPassword(false) }} /> }
                        { !showConfirmPassword && <BsFillEyeFill onClick={() => { setShowConfirmPassword(true) }} /> }
                      </span>
                    </div>
                    { confirmPasswordMessage && <Message msg={confirmPasswordMessage} status={errMsgStyle} color='red' /> }
                  </div>

                  {/* <!-- Row 4: Full Width --> */}
                  <div className="col-12">
                    <label htmlFor="address" className="form-label">Category</label>
                    <select 
                        className="form-select form-select-lg fs-6 py-3" 
                        defaultValue={userInfo.getMode()}
                        aria-label="Default" 
                        style={{ fontSize: '7px' }}
                        onChange={
                          (e) => {
                            setMode(e.target.value)
                            userInfo.setMode(e.target.value)
                          }
                        }
                    >
                       <option value={-1}>- Select Category -</option>
                       {
                         userType?.map((type, index) => {
                           return (
                              <option key={index} value={type.toLowerCase()}>{type}</option>
                              // <option key={index} value={type.toLowerCase()} selected={type === userInfo.getMode().toLowerCase()}>{type}</option>
                           )
                         })
                       }
                    </select>
                  </div>

                  {/* <!-- Row 3: Two Columns --> */}
                  <div className="col-md-12">
                    <label htmlFor="password" className="form-label">Company Name</label>
                    <input type="text" className="form-control" id="password" autoComplete='off'
                        defaultValue={userInfo.getCompanyName()}
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setCompanyName(value)
                          setCompanyNameMessage("")
                          userInfo.setCompanyName(value)
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setCompanyNameMessage(COMPANY_NAME_MESSAGE)
                          }
                        }}                        
                    />
                    { companyNameMessage && <Message msg={companyNameMessage} status={errMsgStyle} color='red' /> }
                  </div>

                  {/* <!-- Row 4: Full Width --> */}
                  {
                    mode === 'dealer' &&                  
                    <div className="col-12">
                      <label htmlFor="address" className="form-label">RC Number</label>
                      <input type="text" className="form-control" id="address" placeholder="" 
                          defaultValue={userInfo.getRcNumber()}
                          onChange={(e) => 
                          {
                            let value = e.target.value
                            setRcNumber(value)
                            setRcNumberMessage("")
                            userInfo.setRcNumber(value)
                          }}
                          onBlur={(e) => 
                          {
                            let value = e.target.value
                            if(value === "" || value === undefined || value === null)
                            {
                              setRcNumberMessage(RC_NUMBER_MESSAGE)
                            }
                          }}                        
                      />
                      {/* { rcNumberMessage && <Message msg={rcNumberMessage} status={errMsgStyle} color='red' /> } */}
                    </div>
                  }

                  {/* <!-- Row 4: Full Width --> */}
                  <div className="col-12">
                    <label htmlFor="address" className="form-label">Company Address</label>
                    <textarea className="form-control" id="exampleTextarea" rows="3"
                      defaultValue={userInfo.getCompanyAddress()}
                      onChange={(e) => 
                      {
                        let value = e.target.value
                        setCompanyAddress(value)
                        setCompanyAddressMessage("")
                        userInfo.setCompanyAddress(value)
                      }}
                      onBlur={(e) => 
                      {
                        let value = e.target.value
                        if(value === "" || value === undefined || value === null)
                        {
                          setCompanyAddressMessage(COMPANY_ADDRESS_MESSAGE)
                        }
                      }}                    
                    >
                      
                    </textarea>
                    { companyAddressMessage && <Message msg={companyAddressMessage} status={errMsgStyle} color='red' /> }
                  </div>             

                  {/* <!-- Row 3: Two Columns --> */}
                  <div 
                    className="col-md-12"
                  >
                    <SingleImageUpload 
                        width={6} 
                        ICloudColour='text-white' 
                        space="w-7/12 md:w-4/12 rounded-md" 
                        onClick={(photo) => 
                        {
                          setPassport(photo)
                          setPassportMessage("")
                        }
                        }  
                    />
                    <div style={{ marginTop: '-30px' }}>
                      { passportMessage && <Message msg={passportMessage} status={errMsgStyle} color='red' /> }                    
                    </div>
                  </div>

                  { 
                    errorMessage && 
                      <div 
                        className='w-100 flex justify-content-center align-content-center border border-white ps-3 py-2 rounded-3 mb-3'
                        style={{ fontSize: '13px', color: 'white' }}
                      >
                        <Message msg={errorMessage} status={errMsgStyle} />
                      </div>
                  }

                  <div className='w-100 d-flex justify-content-center align-items-center' style={{ marginTop: '14px', padding: '0px' }}>
                  {/* <div 
                    className="col-12 flex align-items-center justify-content-center gap-3"
                  > */}
                    <div 
                      className='col-8 col-md-10 align-text-left'
                      style={{ marginLeft: '-10px', marginTop: '-20px' }}
                    >
                      <Link style={{ fontSize: '12px' }} className='fw-bold left registerLoginLink' href={'/login'}
                      >
                        Login
                      </Link>
                    </div>
                    <div 
                      className='col-2 col-md-1 fw-semibold mb-3 py-2 px-md-5 px-4 registerLink rounded-3 flex justify-content-center align-content-center cursor-pointer'
                      onClick={
                        () => {
                          handleSubmit()
                        }
                      }                    
                    >
                      { loading ? <BeatLoader size={10} color="white" className="" /> : "Register"}
                    </div>
                    {/* </div> */}
                  </div>

                </div>

             </div>            
           </div>             
          
        </div>
      </div>
     </>    
  )
}
