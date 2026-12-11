'use server';

import { cookies } from "next/headers";
import ListingCategories from "./ListingCategoriesx";


export default async function CategoryListing() 
{
  const cookieStore = cookies()
  const cookie = cookieStore.get('autohubmachinery')
   
  
  return <ListingCategories cookie={cookie?.value} />   
  
}
