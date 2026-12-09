"use client";
import React, { useEffect, useRef, useState } from "react";

import emailjs from "@emailjs/browser";
import Message from "@/app/shared/Message";
import { BeatLoader } from "react-spinners";
import toast from "react-hot-toast";


export default function Contact({ user }) 
{  
  const FIRST_NAME_MESSAGE = 'Enter Firstname'
  const SURNAME_MESSAGE = 'Enter Surname'
  const EMAIL_MESSAGE = 'Enter Email'
  const PHONE_NUMBER_MESSAGE = 'Enter Phone Number'
  const WRITE_UP_MESSAGE = 'Enter Message'
  
  
  const [loading, setLoading] = useState(false)
  
  const [firstname, setFirstname] = useState("")
  const [firstnameMessage, setFirstnameMessage] = useState("")
  
  const [surname, setSurname] = useState("")
  const [surnameMessage, setSurnameMessage] = useState("")
  
  const [email, setEmail] = useState("")
  const [emailMessage, setEmailMessage] = useState("")
  
  const [phone, setPhone] = useState("")
  const [phoneMessage, setPhoneMessage] = useState("")

  const [writeUp, setWriteUp] = useState('')
  const [writeUpMessage, setWriteUpMessage] = useState("") 
  
  const [errMsgStyle, setErrMsgStyle] = useState('')
  const [errorMessage, setErrorMessage] = useState("")


  const formRef = useRef();
  const [success, setSuccess] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => 
  {
    setFirstname("")
    setSurname("")
    setEmail("")
    setPhone("")
    setWriteUp("")
    setTimeout(() => {
      setSuccess(false)
    }, 4000)
  }, [success])

  const handleShowMessage = async () => 
  {
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  const validateEmail = () => 
  {
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let isValid = email.match(regex);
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
    if(firstname === ""){ setFirstnameMessage(FIRST_NAME_MESSAGE); validity = 1 + validity }      
    if(surname === ""){ setSurnameMessage(SURNAME_MESSAGE); validity = 1 + validity }
    if(!validateEmail()){ setEmailMessage("Provide a valid email"); validity = 1 + validity }
    if(phone === ""){ setPhoneMessage(PHONE_NUMBER_MESSAGE); validity = 1 + validity }
    if(writeUp === ""){ setWriteUpMessage(WRITE_UP_MESSAGE); validity = 1 + validity }
    return validity
  } 
  
  const handleSubmit = async () => 
  {
    setLoading(true)
    const checkFields = allFields()
    if(checkFields === 0)
    {
      try 
      {
        const result = await fetch(`${process.env.URL}/api/contact`, {
          method: 'POST',
          headers: {
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${user}`,
           'Accept': 'application/json'
          },
          body: JSON.stringify({ firstname: firstname, surname: surname, email: email, phone: phone, message: writeUp  })
        });

        if (!result.ok) {
          throw new Error(`HTTP error! status: ${result.status}`);
        }
        if(result?.status === 200)
        {
          const response = await result.json()
          setSuccess(true)
          toast.success(response?.message);
          setLoading(false);
        }       

      } catch (error) {
        // setResponseMsg('Network error occurred.');
        console.log(error)
        setLoading(false);
      }
    }  else {
      setLoading(false);
    }
  }  

  return (
    <>
      <section className="flat-property">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="inner-heading flex-two flex-wrap">
                <h1 className="heading-listing">Contact us</h1>
                <div className="social-listing flex-six flex-wrap">
                  <p>Share this page:</p>
                  <div className="icon-social style1">
                    <a href="#">
                      <i className="icon-autodeal-facebook" />
                    </a>
                    <a href="#">
                      <i className="icon-autodeal-linkedin" />
                    </a>
                    <a href="#">
                      <i className="icon-autodeal-twitter" />
                    </a>
                    <a href="#">
                      <i className="icon-autodeal-instagram" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="tf-section-contact">
        <div className="container">
          <div className="row">
            <div className="col-md-8 contact-left">
              <div className="heading-section mb-30">

                <h4>Drop Us a Line</h4>
                <p className="mt-12">
                  Feel free to connect with us through our online channels for
                  updates, news, and more.
                </p>
              </div>
              <div id="comments" className="comments">
                <div className="respond-comment">
                  <form
                    onSubmit={handleSubmit}
                    ref={formRef}
                    id="loan-calculator"
                    className="comment-form form-submit"
                    acceptCharset="utf-8"
                  >
                    <div className="grid-sw-2">
                      <fieldset className="email-wrap style-text">
                        <label className="font-1 fs-14 fw-5">Firstname</label>
                        <input
                          type="text"
                          className="tb-my-input shadow mb-1"
                          name="name"
                          value={firstname}
                          placeholder="Provide firstname"                           
                          onChange={(e) => 
                          {
                            let value = e.target.value
                            setFirstname(value)
                            setFirstnameMessage("")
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
                        { firstnameMessage && <Message size="14px" msg={firstnameMessage} status={errMsgStyle} color='red' /> }
                      </fieldset>
                      <fieldset className="email-wrap style-text">
                        <label className="font-1 fs-14 fw-5">Surname</label>
                        <input
                          type="text"
                          className="tb-my-input shadow mb-1"
                          name="name"
                          placeholder="Provide surname"
                          value={surname}
                          onChange={(e) => 
                          {
                            let value = e.target.value
                            setSurname(value)
                            setSurnameMessage("")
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
                        { surnameMessage && <Message size="14px" msg={surnameMessage} status={errMsgStyle} color='red' /> }
                      </fieldset>
                    </div>
                    <div className="grid-sw-2">
                      <fieldset className="email-wrap style-text">
                        <label className="font-1 fs-14 fw-5">
                          Phone Numbers
                        </label>
                        <input
                          type="tel"
                          className="tb-my-input shadow mb-1"
                          name="tel"
                          placeholder="Phone Numbers"
                          value={phone}
                          onChange={(e) => 
                          {
                            let value = e.target.value
                            setPhone(value)
                            setPhoneMessage("")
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
                        { phoneMessage && <Message size="14px" msg={phoneMessage} status={errMsgStyle} color='red' /> }
                      </fieldset>
                      <fieldset className="phone-wrap style-text">
                        <label className="font-1 fs-14 fw-5">
                          Email address
                        </label>
                        <input
                          type="email"
                          className="tb-my-input shadow mb-1"
                          name="email"
                          placeholder="Your email"
                          value={email}
                          onChange={(e) => 
                          {
                            let value = e.target.value
                            setEmail(value)
                            setEmailMessage("")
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
                        { emailMessage && <Message size="14px" msg={emailMessage} status={errMsgStyle} color='red' /> }
                      </fieldset>
                    </div>
                    <fieldset className="phone-wrap style-text">
                      <label className="font-1 fs-14 fw-5">Your Message</label>
                      <textarea
                        id="comment-message"
                        name="message"
                        rows={4}
                        tabIndex={4}
                        placeholder="Your message"
                        aria-required="true"                        
                        value={writeUp}
                        className="shadow"
                        onChange={(e) => 
                        {
                          let value = e.target.value
                          setWriteUp(value)
                          setWriteUpMessage("")
                        }}
                        onBlur={(e) => 
                        {
                          let value = e.target.value
                          if(value === "" || value === undefined || value === null)
                          {
                            setWriteUp(WRITE_UP_MESSAGE)
                          }
                        }} 
                      />
                      { writeUpMessage && <Message size="14px" msg={writeUpMessage} status={errMsgStyle} color='red' /> }
                    </fieldset>

                    { success && <Message size="14px" msg={'Message Sent'} status={'p-3 fw-bold text-success rounded-3 mb-2 border border-success'} color='red' /> }
                   
                    <div 
                      className="button-boxs"
                      onClick={handleSubmit}
                    >
                      <div 
                        className="bg-black text-white rounded-3 py-3 px-5"
                        style={{ width: 'fit-content', cursor: 'pointer' }}
                      >
                        { loading ? <BeatLoader size={10} color="white" className="" /> : "Send"}
                      </div>
                    </div>

                  </form>
                </div>
              </div>
            </div>
            <div className="col-md-4 contact-right">
              <div className="contact-info border-1">
                <h2 className="mb-30">Contact Us</h2>
                <div className="wrap-info">
                  <div className="box-info">
                    <h5>Address</h5>
                    <p>
                      Plot 2015, Festac Link Road, Amuwo Odofin, Lagos State
                    </p>
                  </div>
                  <div className="box-info">
                    <h5>Infomation:</h5>
                    <p>09133333357</p>
                    <p>enquiries@autohub.africa</p>
                  </div>
                  <div className="box-info">
                    <h5>Opentime:</h5>
                    {/* <p>Monay - Friday: 08:00 - 20:00</p>
                    <p>Saturday - Sunday: 10:00 - 18:00</p> */}
                  </div>
                  <div className="box-info">
                    <h5>Follow Us:</h5>
                    <div className="icon-social style2">
                      <a href="#">
                        <i className="icon-autodeal-facebook" />
                      </a>
                      <a href="#">
                        <i className="icon-autodeal-linkedin" />
                      </a>
                      <a href="#">
                        <i className="icon-autodeal-twitter" />
                      </a>
                      <a href="#">
                        <i className="icon-autodeal-instagram" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
