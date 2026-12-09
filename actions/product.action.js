"use server";

import { BASE_URL } from "@/constant/Path";



export const getAllProductOnShelf = async (currentPage) => 
{
  const perPage = 20
  let ApiUrl = `${process.env.URL}/api/active/${currentPage}/${perPage}`
  return await fetch(`${ApiUrl}`, 
  {
    next: { revalidate: 60 },
  }).then((res) => res.json());
}

export async function productDetail(url) 
{
  try 
  {
    let endPoint = `detail/${url}`
    const ApiUrl = `${BASE_URL}${endPoint}`
   
    const res = await fetch(ApiUrl)
    return await res.json()
   
  } catch (error) {
     console.error("Error fetching data:", error);
     return [];
  }
}

export async function productCategories() 
{
  try 
  {
    let endPoint = `advert/categories`
    const ApiUrl = `${BASE_URL}${endPoint}`
   
    const res = await fetch(ApiUrl);
    return await res.json()
   
  } catch (error) {
     console.error("Error fetching data:", error);
     return [];
  }
}

export async function CategoryProduct(currentPage, category)
{
    const perPage = 12
    let endPoint = 'category'
    let ApiUrl = `${BASE_URL}${endPoint}/${currentPage}/${perPage}/${category}`
    try 
    {
        let response = await fetch(ApiUrl, { cache: 'no-store' } )
        if(!response.ok)
        {
            throw new Error(`HTTP Error! status: ${response.status}`)
        }            
        const data = await response.json()
        return data;

    } catch (error) {
        
        return error   
    }
}