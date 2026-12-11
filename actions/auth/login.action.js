'use server';

import axios from 'axios';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function logout() 
{ 
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')
  let operation = false

  await axios.post(`${process.env.URL}/api/auth/logout`, {}, { 
    headers: { 
     'Content-Type': 'application/json',
     'Authorization': `Bearer ${cookie?.value}`,
    } 
  }).then(() => {
     operation = true
  }).catch((error) => {
      console.log(error)
  })

  if(operation)
  { 
    cookieStore.delete('autohubmachinery')
    // redirect('/')    
    return 'successful'
  } 

}
