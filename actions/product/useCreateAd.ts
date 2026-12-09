import { BASE_URL } from "@/constant/Path"
import { useEffect, useState } from "react"



export async function AdvertData()
{
    let endPoint = 'landing-data'
    let ApiUrl = `${BASE_URL}${endPoint}`
    try 
    {
        let response = await fetch(ApiUrl)
        if(!response.ok)
        {
            throw new Error(`HTTP Error! status: ${response.status}`)
        }            
        const result = await response.json()      
        return { status: true, data: result }

    } catch (error) {
        return { status: false, data: error } 
    }
}

export const useCreateAd = () => 
{
    const [appData, setAppData] = useState({ data: null, isLoading: false, isSuccess: false, isError: false, error: "", completed: '' })
    useEffect(() => 
    {
        setAppData((data) => ({ ...data, isLoading: true}))
        callApi()     
    }, [])

    const callApi = async () => 
    {
        const response: any = await AdvertData()
        if(response?.status === true)
        {
          console.log(response?.data)
          setAppData({
                        data: response?.data,
                        isLoading: false,
                        isSuccess: response?.status,
                        isError: false,
                        error: "",
                        completed: "yes"
                      }
                    )
        } else {
          setAppData({
                        data: null,
                        isLoading: false,
                        isSuccess: response?.status,
                        isError: true,
                        error: response?.data,
                        completed: "no"
                    }
                  )
        } 
    }
    const { data, isLoading, isSuccess, isError, error, completed } = appData
    return { data, isLoading, isSuccess, isError, error, completed }
}