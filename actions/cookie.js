'use server'

import { cookies } from "next/headers"

export async function getCookieAction()
{
   const cookieStore = cookies()
   const cookie = cookieStore.get('autohubmachinery')
   return cookie ? cookie?.value : null
}