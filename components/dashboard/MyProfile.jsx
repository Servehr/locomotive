"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BeatLoader, ClipLoader } from "react-spinners";
import { useStore } from "@/state/store";
import { useQuery } from "@tanstack/react-query";
import Message from "@/app/shared/Message";
import delay from "delay";
import toast from "react-hot-toast";
import { reduceImageSize } from "@/app/shared/image";


const UserDetail = async (user) => 
{
   let ApiUrl = `/api/users/profile`
   const result = await fetch(`${process.env.URL}${ApiUrl}`, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/json',
       'Authorization': `Bearer ${user}`
     }
   });
  
   if (!result.ok) 
   {
     //  throw new Error(`HTTP error! status: ${result.status}`);
     const res = await result.json()
     if(res.status === 401 || res.status === 500)
     {
       redirect('/login')
     }
   }
   const profileResponse = await result.json()
   return profileResponse;     
}   


export default function MyProfile({ user }) 
{
  const profile = useStore((state) => state)
      
  const { data, isLoading, refetch } = useQuery({ queryKey: [`user-profile`, user], queryFn: () => UserDetail(user), refetchOnWindowFocus: true, refetchOnMount: true, gcTime: 0, staleTime: 0 })

  const COMPANY_NAME_MESSAGE = 'Enter Company Name'
  const COMPANY_ADDRESS_MESSAGE = 'Enter Company Address'
  const RC_NUMBER_MESSAGE = 'Enter RC Number'
  const FIRST_NAME_MESSAGE = 'Enter Firstname'
  const SURNAME_MESSAGE = 'Enter Surname'
  const EMAIL_MESSAGE = 'Enter Email'
  const PHONE_NUMBER_MESSAGE = 'Enter Phone Number'
    
  const [loading, setLoading] = useState(false)
    
  const [companyName, setCompanyName] = useState('')
  const [companyNameMessage, setCompanyNameMessage] = useState("")
   
  const [companyAddress, setCompanyAddress] = useState('')
  const [companyAddressMessage, setCompanyAddressMessage] = useState("")
    
  const [rcNumber, setRcNumber] = useState('')
  const [rcNumberMessage, setRcNumberMessage] = useState("")
   
  const [firstname, setFirstname] = useState('')
  const [firstnameMessage, setFirstnameMessage] = useState("")
    
  const [surname, setSurname] = useState('')
  const [surnameMessage, setSurnameMessage] = useState("")
  
  const [middlename, setMiddlename] = useState('')
  const [middlenameMessage, setMiddlenameMessage] = useState("")
    
  const [email, setEmail] = useState('')
  const [emailMessage, setEmailMessage] = useState("")
    
  const [phone, setPhone] = useState('')
  const [phoneMessage, setPhoneMessage] = useState("")
     
  const [errMsgStyle, setErrMsgStyle] = useState('')
  const [errorMessage, setErrorMessage] = useState("")

  const [successStyle, setSuccessStyle] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const [success, setSuccess] = useState(false)


  const [isUploading, setIsUploading] = useState(false)
  const [picture, setPicture] = useState(profile.getPassport())
  const [imgUrl, setUrl] = useState("")
  const [rawImage, setRawImage] = useState("")
  const [passportErrMsgStyle, setpassportErrMsgStyle] = useState('')
  const [passportErrorMessage, setpassportErrorMessage] = useState("") 
  const [cancel, setCancel] = useState(false) 
  const [toUpload, setToUpload] = useState(false) 


  useEffect(() => 
  {
    // setPicture(userState.getPassport())
    setpassportErrMsgStyle('fs-3 text-white fw-bold bg-danger rounded-3 py-3 px-5')
    setpassportErrorMessage("")
  }, [])  

    
  useEffect(() => 
  {
    // chngPix(picture)
  }, [picture]) 
      
  useEffect(() => 
  {
    // chngImgrl(picture)
    // userState.setPassport(picture)
  }, [imgUrl])
  
  useEffect(() => 
  {
  
  }, [rawImage, cancel, toUpload]) 

  const ChangeImage = async () =>
  {
    setIsUploading(true)
    let ApiUrl = '/api/users/change-picture'
    const result = await fetch(`${process.env.URL}${ApiUrl}`, {
      method: 'PUT',
        headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user}`,
        'Accept': 'application/json'
      },
      body: JSON.stringify({ passport: rawImage })
    });

    if (!result.ok) 
    {  
      // throw new Error(`HTTP error! status: ${result.status}`);
      setLoading(false)
      setErrorMessage("Updating Profile failed")
      return false  
    }
    if(result?.status === 200)
    {
      const response = await result.json()
      setToUpload(false)
      setIsUploading(false)  
      setUrl("")             
      setCancel(false)
      setPicture(response?.data?.passport)
      profile.setPassport(response?.data?.passport) 
    }
  }
  
  const imageUrlToDisplay = (file) => 
  {
    setToUpload(true)
    const img = file[0]
    const displayedImage = URL.createObjectURL(img)
    setPicture("")
    setUrl(displayedImage)
  
    const image = Array.from(file)        
    Promise.all(
      image.map((file) => 
       {
         return new Promise((resolve, reject) => 
         {
           const reader = new FileReader();
           reader.readAsDataURL(file);
           reader.onload = async () => 
           {                        
             let sizeToCalculate = reader.result
             let x = await reduceImageSize(sizeToCalculate)
             resolve(x)
           }
           reader.onerror = (error) => reject(error);
         });
       })
      ).then((results) => {
        let x = results[0]
        setRawImage(x)
      });
  }
  
  const closeIt = () => 
  {
    setUrl(profile.getPassport())  
    setToUpload(false)
    setCancel(true)             
  }  

  useEffect(() => 
  {
     
  }, [success])

  const [preview, setPreview] = useState(
    "/assets/images/dashboard/avt-profile.jpg"
  );

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result); // Set the preview to the uploaded image
      };
      reader.readAsDataURL(file);
    }
  };

const UpdateProfile = async (type) => 
{
  setLoading(true)
  await delay(2000)
            
    let userr
    if(type === 'dealer')
    {
      userr = {
        company_name: (companyName === "") ? data?.data?.dealers?.company_name : companyName,
        company_address: (companyAddress === "") ? data?.data?.dealers?.company_address : companyAddress,
        rc_number: (rcNumber === "") ? data?.data?.dealers?.rc_number : rcNumber,
        firstname: (firstname === "") ? data?.data?.firstname : firstname,
        surname: (surname === "") ? data?.data?.surname : surname,
        middlename: (middlename === "") ? data?.data?.middlename : middlename,
        phone: (phone === "") ? data?.data?.phone : phone,
        email: (email === "") ? data?.data?.email : email,
      }
    } if(type === 'affiliate') {
        userr = {
          company_name: (companyName === "") ? data?.data?.affiliate?.company_name : companyName,
          company_address: (companyAddress === "") ? data?.data?.affiliate?.company_address : companyAddress,
          firstname: (firstname === "") ? data?.data?.firstname : firstname,
          surname: (surname === "") ? data?.data?.surname : surname,
          middlename: (middlename === "") ? data?.data?.middlename : middlename,
          phone: (phone === "") ? data?.data?.phone : phone,
          email: (email === "") ? data?.data?.email : email,
      }
    } else {
        userr = {
            firstname: (firstname === "") ? data?.data?.firstname : firstname,
            surname: (surname === "") ? data?.data?.surname : surname,
            middlename: (middlename === "") ? data?.data?.middlename : middlename,
            phone: (phone === "") ? data?.data?.phone : phone,
            email: (email === "") ? data?.data?.email : email,
        }                        
    }

    let ApiUrl = `/api/users/update-profile`
    const result = await fetch(`${process.env.URL}${ApiUrl}`, {
      method: 'PUT',
        headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user}`,
        'Accept': 'application/json'
      },
      body: JSON.stringify({ data: userr })
    });

    if (!result.ok) 
    {           
      if(result?.status === 403)
      {
        const response = await result.json()
        // setValidationMessage(response?.message)
      }
      // throw new Error(`HTTP error! status: ${result.status}`);
      setLoading(false)
      return false
    }
          
    if(result?.status === 200)
    {
      // setValidationMessage("")
      refetch()
      const response = await result.json()
      setSuccess(true)
      toast.success(response?.message);
      setLoading(false);
      setTimeout(() => {
        setSuccess(false)
      }, 5000)
    }
  }  
  
  return (

    <>
        {
          isLoading &&
           <div 
             className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
             style={{ height: '500px' }}
           >
             <ClipLoader color="#36d7b7" size={50} loading={true} /> 
           </div>
        }

        { !isLoading &&
            <div 
              className="container"
            >
              <div 
                className="row"
              >
                <div 
                  className="col-md-12"
                  style={{ paddingBottom: '-10px' }}
                >
                  <div 
                    className="content-area"
                  >
                    <main id="main" className="main-content" style={{ marginTop: '-8px' }}>
                      <div className="tfcl-dashboard">
                        <h4 
                          className="admin-title mb-3"
                        >
                          Edit profile
                        </h4>                       

                        <div className="tfcl-add-listing profile-inner" style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}>
                          {/* <h3>Avatar</h3> */}
                          <div className="tfcl_choose_avatar" style={{ marginBottom: '-10px' }}>
                            <div className="avatar">
                              <div className="form-group" style={{ marginBottom: '-5px' }}>

                              <div 
                                  className='w-full d-flex md:flex px-2 md:-mt-0 -mt-10'
                              >      
                                  <div 
                                      className="flex justify-left w-10/12 md:w-4/12 rounded-lg mx-auto"
                                  >
                                      { picture && <Image src={`${picture}`} alt={`${picture}`} width={400} height={400}  className='flex left bg-primary mb-3 rounded-3' style={{ width: '300px' }} />  }
                                      { imgUrl && <Image src={`${imgUrl}`} alt={`${imgUrl}`} width={400} height={400} className='flex left bg-primary mb-3 rounded-3' style={{ width: '300px' }} />   }
                                  </div>
                              </div>

                              <div 
                                  className="row mx-auto flex justify-content-center align-items-center mb-1"
                              >
                                  { errorMessage && <Message msg={errorMessage} status={errMsgStyle} />  }
                              </div>                              

                              </div>
                              <div className="choose-box">
                                <label className="mb-2">Change Picture</label>
                                <div className="form-group relative pb-2 pt-2">
                                  <input
                                    type="file"
                                    className="form-control ip-file"
                                    accept="image/*"
                                    onChange={
                                        (e) => {
                                                  imageUrlToDisplay(e.target.files)
                                              }
                                    } 
                                    // onChange={handleImageUpload}
                                  />
                                  <label htmlFor="tfcl_avatar" style={{ width: 'fit-content', fontSize: '8px' }}>
                                    <button type="button">Choose file</button>
                                  </label>
                                </div>
                                {/* <span className="notify-avatar">
                                  PNG, JPG, SVG dimension (400 * 400) max file not more
                                  then size 4 mb
                                </span> */}
                              </div>
                            </div>
                          </div>
                          {/* <h3 className="form-title">Information</h3> */}



                          {                           
                            (toUpload === true) &&
                              <div 
                                  className="flex items-center gap-5 mt-2 sm:flex justify-left mb-2 mx-5 -ml-1 justify-center"
                              >                                        
                                  <button 
                                      className="py-2 px-4 btn btn-danger text-white rounded-3 w-20" style={{ fontSize: '13px', padding: '20px 20px 20px 20px' }}
                                      onClick={closeIt}
                                  >
                                      Cancel
                                  </button>
                                  <button 
                                      className="py-2 px-4 btn btn-primary text-white rounded-3 w-20" style={{ fontSize: '13px', padding: '20px 20px 20px 20px' }}
                                      onClick={ChangeImage}
                                  >
                                  {   (isUploading === true) ? ( <BeatLoader size={9} color="#fff" />) : ( "Upload Image" )  }
                                  </button>
                              </div>
                          }



                          <div  
                            className='w-100 d-flex gap-10 mb-md-3 h-auto mt-md-0'
                          > 
                            { passportErrorMessage && <Message msg={passportErrorMessage} status={passportErrMsgStyle} />  }
                            { success && <Message size="14px" msg={'Profile Updated'} status={'p-3 fw-bold text-primary mt-3 rounded-3 mb-2 border border-warning'} color='red' /> }
                          </div>                           

                          <div className="form-group-2">
                            <div className="form-group">
                              <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Firstaname</label>
                              <input
                                type="text"
                                className="form-control "
                                name="listing_title"
                                placeholder="Your firstname"
                                defaultValue={data?.data?.firstname}
                                style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                onChange={(e) => 
                                {
                                  let value = e.target.value
                                  setFirstname(value)
                                  setFirstnameMessage("")
                                  profile.setFirstname(value)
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
                              { firstnameMessage && <Message msg={firstnameMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                            </div>
                            <div className="form-group">
                              <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Surname</label>
                              <input
                                type="text"
                                className="form-control "
                                name="listing_title"
                                placeholder="Your firstname"
                                defaultValue={data?.data?.surname}
                                style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                onChange={(e) => 
                                {
                                  let value = e.target.value
                                  setSurname(value)
                                  setSurnameMessage("")
                                  profile.setSurname(value)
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
                              { surnameMessage && <Message msg={surnameMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                            </div>
                          </div>

                          <div className="form-group-2">
                            <div className="form-group">
                              <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Middlename</label>
                              <input
                                type="text"
                                className="form-control "
                                name="listing_title"
                                defaultValue={data?.data?.middlename}
                                style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                onChange={(e) => 
                                {
                                  let value = e.target.value
                                  setMiddlename(value)
                                  setMiddlenameMessage(value)
                                  profile.setMiddlename(value)
                                }}                                
                              />
                            </div>
                            <div className="form-group">
                              <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Email address</label>
                              <input
                                type="text"
                                className="form-control "
                                name="listing_title"
                                defaultValue={data?.data?.email}
                                style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                onChange={(e) => 
                                {
                                  let value = e.target.value
                                  setEmail(value)
                                  setEmailMessage("")
                                  profile.setEmail(value)
                                }}
                                onBlur={(e) => 
                                {
                                  let value = e.target.value
                                  if(value === "" || value === undefined || value === null)
                                  {
                                    setEmailMessage(EMAIL_MESSAGE)
                                  }
                                }}                                
                              />
                              { emailMessage && <Message msg={emailMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                            </div>
                            <div className="form-group">
                              <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Your phone</label>
                              <input
                                type="text"
                                className="form-control w-100"
                                name="listing_title"
                                defaultValue={data?.data?.phone}
                                style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                onChange={(e) => 
                                {
                                  let value = e.target.value
                                  setPhone(value)
                                  setPhoneMessage("")
                                  profile.setPhone(value)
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
                              { phoneMessage && <Message msg={phoneMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                            </div>
                          </div>  


                        {  
                          profile.getMode() === 'dealer' || profile.getMode() === 'affiliate' &&
                          <>
                              <div className="form-group-2">
                              <div className="form-group">
                                <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Company Name</label>
                                <input
                                  type="text"
                                  className="form-control "
                                  name="listing_title"
                                  defaultValue={data?.data?.company_name}
                                  style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                  onChange={(e) => 
                                  {
                                    let value = e.target.value
                                    setCompanyName(value)
                                    setCompanyNameMessage("")
                                    profile.setCompanyName(value)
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
                                { companyNameMessage && <Message msg={companyNameMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                              </div>

                              {
                                 profile.getMode() === "dealer" &&
                                  <div className="form-group">
                                    <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>RC Number</label>
                                    <input
                                      type="text"
                                      className="form-control "
                                      name="listing_title"
                                      defaultValue={data?.data?.rc_number}
                                      style={{ marginBottom: '-5px', border: '2px solid #e9ebf1' }}
                                      onChange={(e) => 
                                      {
                                        let value = e.target.value
                                        setRcNumber(value)
                                        setRcNumberMessage("")
                                        profile.setRcNumber(value)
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
                                    { rcNumberMessage && <Message msg={rcNumberMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                                  </div>
                              }
                            </div>
                            
                            <div className="form-group">
                              <label htmlFor="listing_title" style={{ fontSize: '12px', marginBottom: '0px' }}>Company Address</label>
                              <textarea
                                name=""
                                id=""
                                placeholder="Your description"
                                defaultValue={data?.data?.company_address}
                                className=""
                                style={{ marginBottom: '-5px', border: '2px solid #e9ebf1', height: '80px' }}
                                onChange={(e) => 
                                {
                                  let value = e.target.value
                                  setCompanyAddress(value)
                                  setCompanyAddressMessage("")
                                  profile.setCompanyAddress(value)
                                }}
                                onBlur={(e) => 
                                {
                                  let value = e.target.value
                                  if(value === "" || value === undefined || value === null)
                                  {
                                    setCompanyAddressMessage(COMPANY_ADDRESS_MESSAGE)
                                  }
                                }}                              
                              />
                              { companyAddressMessage && <Message msg={companyAddressMessage} status={'text-red-600 -mt-1 font-bold rounded-md'} /> }
                            </div>
                          </>
                           
                        }
                          <div 
                            className="row ms-1"
                          >
                            <button
                              onClick={() => {
                                // alert(data?.plus)
                                UpdateProfile(data?.data?.plus)
                              }} 
                              className="block w-20 btn btn-success shadow text-white fw-bold py-4 px-8 rounded-2"
                              style={{ width: 'fit-content', fontSize: '12px' }}
                            >
                              { loading ? <BeatLoader size={10} color="white" className="" /> : "Save and Update"}
                            </button>
                            {/* <button className="pre-btn">Save &amp; Update</button> */}
                          </div>
                          
                        </div>
                      </div>
                    </main>
                  </div>
                </div>

              </div>
            </div>
      }
    </>
  );
}
