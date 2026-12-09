import { cookies } from "next/headers";
import DisplayProduct from "./display";

export const revalidate = 0


export default function ProductDetail({ params }) 
{   
   const cookieStore = cookies()
   const cookie = cookieStore.get('autohubmachinery')
   const url = params?.slug

   return  <DisplayProduct url={url} user={cookie?.value} />
}