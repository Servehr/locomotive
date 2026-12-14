"use client";

import { useEffect, useState } from "react";
import { redirect, usePathname, useRouter } from "next/navigation";
import { useStore } from "@/state/store";
import { Navigate } from "react-router-dom";
// import { redirect } from 'next/navigation';

export function IsUserAuthenticated({user, children }) 
{
  const userInfo = useStore((state) => state)
  const [userIsInSession, setUserInSession] = useState("")
  const router = useRouter()

  useEffect(() => 
  {
    checkForSession()
  }, []);

  useEffect(() => {

  }, [userIsInSession])

 const checkForSession = async () => 
 {
    try 
    {
      const res = await fetch('/api/recheck', {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json', 
          'Accept': 'application/json', 
          'Authorization': `Bearer ${user}` 
        },
      });
      const data = await res.json()
      console.log(data)
      if(data?.status === 200)
      {
         setUserInSession("active")
        //  return children
      }
      if(data?.status === 401)
      {
        userInfo.setFirstname('')
        userInfo.setSurname('')
        userInfo.setEmail('')
        userInfo.setPhone('')
        userInfo.setMode('')
        userInfo.setCompanyName('')
        userInfo.setRcNumber('')
        userInfo.setCompanyAddress('')
        setUserInSession("inactive")
        router.push('/login')
      }
      
    } catch (error) {
        console.log(error)
    } 
  }

  return children

}
