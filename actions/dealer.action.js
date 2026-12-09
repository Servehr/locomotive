"use server";

import { BASE_URL } from "../constant/Path";

export async function fetchDealers(searchQuery, currentPage, perPage) 
{
  try 
  {
    let theQuery = searchQuery.trim()
    let endPoint = (theQuery.length === 0) ? `dealers/${currentPage}/${perPage}` :  `dealers/${currentPage}/${perPage}/${theQuery}`
    const ApiUrl = `${BASE_URL}${endPoint}`
   
    const res = await fetch(ApiUrl);
    return await res.json()
   
  } catch (error) {
     console.error("Error fetching data:", error);
     return [];
  }
}

export async function fetchDealerListing(currentPage, perPage, user) 
{
  try 
  {
    let endPoint = `dealer-detail/${currentPage}/${perPage}/${user}`
    const ApiUrl = `${BASE_URL}${endPoint}`
   
    const res = await fetch(ApiUrl);
    return await res.json()
   
  } catch (error) {
     console.error("Error fetching data:", error);
     return [];
  }
}
   