// app/actions/fetch-posts.ts
"use server";

import { BASE_URL } from "../constant/Path";

export async function fetchProducts() 
{
  try 
  {
    const endPoint = 'landing'
     

    const res = await fetch(ApiUrl);
    const data = await res.json();
    
    return data.products || [];

  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}
