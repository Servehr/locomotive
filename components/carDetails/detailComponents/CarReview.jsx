"use client";
import Message from "@/app/shared/Message";
import { BASE_URL } from "@/constant/Path";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { ClipLoader, ScaleLoader } from "react-spinners";




const userComments = async (productId, user) => 
{
  let endPoint = `product/comments/${productId}`
  const ApiUrl = `${BASE_URL}${endPoint}`
  
  const response = await fetch(ApiUrl, {
    method: 'GET',
    headers: {      
      'Authorization': `Bearer ${user}`, 
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) throw new Error('Network response was not ok');
  return await response.json();
};

export default function CarReview({ productId, user, seller }) 
{
  const { data, isLoading: isLoadingComment, refetch } = useQuery({ queryKey: [`product-comment-${productId}`, productId, user], queryFn: () => userComments(Number(productId), user), refetchOnWindowFocus: true })
  if(!isLoadingComment)
  {
    console.log(data)
    console.log(data?.data)
  }
  
  const [isLoading, setIsLoading] = useState(false)
  const [comment, setComment] = useState('')

  const [errMsgStyle, setErrMsgStyle] = useState('')
  const [errorMessage, setErrorMessage] = useState("")

  const [successMsgStyle, setSuccessMsgStyle] = useState('')
  const [successMessage, setSuccessMessage] = useState("")
  
  useEffect(() => 
  {
     setErrMsgStyle('text-danger fs-1 border-2 border-danger')
     setErrorMessage("")
     setSuccessMsgStyle('text-success fs-7 px-2 py-3 mb-2 border border-1 rounded-3 border-success')
     setSuccessMessage("")
  }, [])  
  
  useEffect(() => 
  {
    
  }, [comment]) 
  
  useEffect(() => 
  {
    setTimeout(() => 
    {
      setErrorMessage("")
    }, 8000) 
  }, [errorMessage])  
  
  useEffect(() => 
  {
    setTimeout(() => 
    {
      setSuccessMessage("")
    }, 8000) 
  }, [successMessage])   

  const SendMessage = async () => 
  {
    setIsLoading(true)
    if(!comment)
    {
       setErrorMessage('Enter message to post')
       setIsLoading(false)
    } else {
      setErrorMessage('')
      let endPoint = `/api/advert/comment`
      const ApiUrl = `${process.env.URL}${endPoint}`
      const result = await fetch(ApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        },
        body: JSON.stringify({ product_id: productId, vendor_id: seller, comments: comment })
      });

      if (!result.ok) {
        throw new Error(`HTTP error! status: ${result.status}`);
      }
      setSuccessMessage('Comment posted')
      setComment("")
      setIsLoading(false)
      refetch()
    }
  }


  return (
    <>
      {/* <div className="widget-rating flex-three mb-30 mt-30">
        <div className="icon-star">
          <i className="icon-autodeal-star" />
        </div>
        <div className="number">4.8</div>
        <div className="content">
          <p className="text-color-2">Overall Rating</p>
          <p className="text-color-2">
            Base on <span className="fw-6">372 Reviews</span>
          </p>
        </div>
      </div> */}
      {
        isLoadingComment &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <ClipLoader color="#36d7b7" size={50} loading={true} /> 
         </div>
      }   
      
      { 
        !isLoadingComment && <>
          <div className="flat-tabs mb-20">
            {/* <div className="box-tab style5 center">
              <ul className="menu-tab tab-title flex">
                <li className="item-title style active">
                  <span className="inner fs-16 fw-5 lh-20">All</span>
                </li>
                <li className="item-title style">
                  <span className="inner fs-16 fw-5 lh-20">Mileage</span>
                </li>
                <li className="item-title style">
                  <span className="inner fs-16 fw-5 lh-20">Performance</span>
                </li>
                <li className="item-title style">
                  <span className="inner fs-16 fw-5 lh-20">Safety</span>
                </li>
                <li className="item-title style">
                  <span className="inner fs-16 fw-5 lh-20">Looks</span>
                </li>
                <li className="item-title style">
                  <span className="inner fs-16 fw-5 lh-20">Comfort</span>
                </li>
              </ul>
            </div> */}

                        
            {/* <div className="row mb-4">
              <h5>Leave a Reply</h5>
            </div> */}
            {
              user && 
                <div 
                  className="wrap-contact wrap-form pd-0"
                  style={{ marginTop: '-20px' }}
                >
                
                  <div id="comments" className="comments">
                    <div className="respond-comment">
                        {/* <div className="inner-1 form-wg flex">
                          <fieldset className="wg-box">
                            <label className="fw-6">Name</label>
                            <input
                              type="text"
                              className="my-input"
                              name="text"
                              placeholder="Your name"
                              required
                            />
                          </fieldset>
                          <fieldset className="wg-box">
                            <label className="fw-6">Email address</label>
                            <input
                              type="email"
                              className="my-input"
                              name="email"
                              placeholder="Your email"
                              required
                            />
                          </fieldset>
                        </div> */}
                        <fieldset className="message-wrap mb-2">
                          {/* <label className="fw-6">Comment</label> */}
                          <textarea
                            id="comment-message"
                            className="mt-2 shadow"
                            name="message"
                            rows={4}
                            tabIndex={4}
                            placeholder="Leave your commente here"
                            aria-required="true"
                            defaultValue={comment}
                            onChange={(e) => 
                            {
                              setComment(e.target.value)
                            }}
                          />
                        </fieldset>                        
                                        
                        {/* <div 
                          className="row mb-1 p-3"
                        > */}
                          { errorMessage && <Message msg={errorMessage} status={'text-danger border border-1 border border-danger px-3 py-2 fs-7 rounded-3 mb-2'} /> }
                          { successMessage && <Message msg={successMessage} status={successMsgStyle} /> }
                        {/* </div> */}
                        
                        <button className="sc-button text-white" name="submit" type="submit">
                          {/* <span>Post Comment</span> */}
                          <div onClick={() => { SendMessage() }}>
                          { isLoading ? <ScaleLoader height={8} color="white" className='font-bold' /> : "Post Comment"}
                          </div>
                        </button>
                        
                    </div>
                  </div>
                </div>
            }            

            <div 
              className="content-tab"
              style={{ marginTop: '30px' }}
            >
              <div className="content-inner tab-content">
                <div className="wrap-review pd-0">
                  <div className="titles mb-10 pt-10">
                    {/* <h4>372 Rating and Reviews</h4> */}
                    {/* <h4>372 Reviews</h4> */}
                    </div>
                    {
                      data?.data?.length === 0 && 
                        <div 
                          className="container d-flex justify-content-center align-items-center p-4 text-gray-500 border border-2" 
                          style={{ height: '140px' }}
                        >
                          <p className="fs-6">No Comment, be the first to leave a comment</p>
                        </div>
                    }
                    
                    { 
                      (data?.data?.length > 0) && data?.data?.map((cmt, index) => 
                      {
                        return (                        
                          <div 
                            key={index}
                            className="comment-list border px-3 pt-3" 
                            style={{ marginTop: '0px' }}
                          >
                            <ol 
                              className="mb-2"
                            >
                              <li>
                                <div 
                                  className="flex-one"
                                >
                                  <div className="comment-list-wrap flex-three">
                                    <div className="images flex-none">
                                      <Image
                                        alt="images"
                                        src={`${cmt?.passport}`}
                                        width={70}
                                        height={70}
                                        style={{ width: '80px' }}
                                      />
                                    </div>
                                    <div className="content">
                                      <h5>{cmt?.firstname} {cmt?.surname}</h5>
                                      <div className="icon-star text-color-3 fs-12">
                                        {/* <i className="icon-autodeal-star" /> */}
                                      </div>
                                    </div>
                                  </div>
                                  <p className="fs-12 lh-16 font">
                                    {cmt?.created_at}
                                  </p>
                              </div>
                              <p 
                                className="texts text-color-2"
                              >
                                { cmt?.comments }
                              </p>
                              </li>
                            </ol>
                          </div>
                        )
                      })
                    }
                    </div>
                  </div>
                </div>
          </div>
        </>
      }

      {
        !user && 
            <div 
              className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
              style={{ height: '260px' }}
            >
              <span>
                <Link 
                  href={'/login'} 
                  className="fs-6 fw-bold text-primary mx-1">Login 
                </Link>
                 to be able to leave a comment
              </span>
            </div>
      }

    </>
  );
}
