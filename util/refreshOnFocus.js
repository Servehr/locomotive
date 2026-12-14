"use client";

import { useEffect } from "react";
import { redirect, usePathname, useRouter } from "next/navigation";
import { useStore } from "@/state/store";

export function RefreshOnFocus() 
{
  const userInfo = useStore((state) => state)
  const pathname = usePathname()
  const router = useRouter();
  const protectedRoute = ['/dashboard', '/my-listing', '/ads', '/slider', '/message', '/my-profile', '/change-password', '/add-listing']

  useEffect(() => 
  {
    const onFocus = () => 
    {
      // router.refresh();
      checkForSession();
    };

    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("focus", onFocus);
    };
  }, [router]);

  // return null;


 const checkForSession = async () => 
 {
   try 
   {
    const res = await fetch('/api/recheck', {
       method: 'GET',
       headers: {
        'Content-Type': 'application/json',
       },
     });
     const data = await res.json()
     console.log(typeof data?.status)
     if(data?.status === 401)
     {console.log("Inside Here")
       userInfo.setFirstname('')
       userInfo.setSurname('')
       userInfo.setEmail('')
       userInfo.setPhone('')
       userInfo.setMode('')
       userInfo.setCompanyName('')
       userInfo.setRcNumber('')
       userInfo.setCompanyAddress('')

      console.log(pathname)

      if(protectedRoute.includes(pathname))
      {console.log("What what")
        console.log(pathname)
        // router.push('/login')
        router.push('/login')
      }
     } else {
       console.log("*****************")
     }
     
   } catch (error) {
      // setErrorMessage('Network error occurred.');
      console.log(error)
   } 
 }



 }
