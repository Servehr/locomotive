"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BsCaretDownFill, BsCaretUpFill } from "react-icons/bs";
import { useClickOutside } from "@/actions/auth/hook/useClickOutside";
import MultipleImageUpload from "@/app/shared/MultipleImageUpload";
import { useStore } from "@/state/store";
import dynamic from "next/dynamic"
import { useRouter, useSearchParams } from "next/navigation";
import delay from "delay"
import api from "@/util/api";
import { BASE_URL } from "@/constant/Path";
import currencyFormatter from "@/util/currency-formatter";
import SelectCountryy from "./SelectCountryy";
import Message from "@/app/shared/Message";
import { Retrieval } from "@/components/Retrieval";
import SelectState from "./SelectState";
import SelectLga from "./SelectLga";
import SelectManufacturer from "./SelectManufacturer";
import SelectModel from "./SelectModel";
import SelectYear from "./SelectYear";
import years from '../../../data/year.json'
import SelectSeries from "./SelectSeries";
import SelectTrim from "./SelectTrim";
import SelectFuel from "./SelectFuel";
import SelectTransmission from "./SelectTransmission";
import SelectColor from "./SelectColor";
import SelectCondition from "./SelectCondition";
import { Specification } from "@/components/Specification";
import './css/index.css'
import { useCreateAd } from "@/actions/product/useCreateAd";
import { ClipLoader, PuffLoader } from "react-spinners";


const ProductDescriptioinEditor = dynamic(
  () => import('./JoEdit/ProductDescriptioinEditor'),
  {
    ssr: false
  }
)

export default function UpdateListing({ user }) 
{
    const router = useRouter()
    const searchParams = useSearchParams()
    const pam = searchParams.get('ytedpfpiemfi986emgogietwbfmvlvjedd')
    const pid = searchParams.get('kfiirnmoeiuuyyh3u4i5pfmnvijurmfjvhrfyfhufyfb')
    const advertState = useStore((state) => state)
    
    const { data,  isLoading, completed } = useCreateAd()

    ///
    const COUNTRY_MESSAGE = 'Select Country'
    const STATE_MESSAGE = 'Select State'
    const LGA_MESSAGE = 'Select Local Government Area'
    const CATEGORY_MESSAGE = 'Select Category'
    const MANUFACTURER_MESSAGE = 'Select Manufacturer'
    const GENERATION_MESSAGE = 'Select Generation'
    // const RESET_MANUFACTURER_MESSAGE = 'Reset Manufacture'
    const MODEL_MESSAGE = 'Select Model'
    const SERIE_MESSAGE = 'Select Serie'
    // const RESET_MODEL_MESSAGE = 'Reset Model'
    const TRIM_MESSAGE = 'Select Trim'
    // const TRIM_MODEL_MESSAGE = 'Reset Trim'
    const ENGINE_MESSAGE = 'Select Engine'
    // const ENGIEN_MODEL_MESSAGE = 'Reset Trim'
    const FUEL_MESSAGE = 'Select Fuel'
    const YEAR_MESSAGE = 'Select Year'
    const COLOUR_MESSAGE = 'Select Colour'
    const TRANSMISSION_MESSAGE = 'Select Transmission'
    const CONDITION_MESSAGE = 'Select Condition'
    const MILEAGE_MESSAGE = 'Select Mileage'
    // const LOCATION_MESSAGE = 'Select Location'
    const CHAISIS_NO_MESSAGE = 'Select Chasis Number'
    const PRICE_MESSAGE = 'Select price'
    const MANUFACTURER_NAME_MESSAGE = 'Enter Manufacturer Name'
    const MODEL_NAME_MESSAGE = 'Enter Model Name'
    const TRIM_NAME_MESSAGE = 'Enter Trim Name'
    const ENGINE_NAME_MESSAGE = 'Enter Engine Name'
    const DESCRIPTION_MESSAGE = 'Enter Prdoduct Description'
    const IMAGE_POSITION_MESSAGE = 'Select any of the image as the main image (the image marked main will be what will appear on the home page)'
    const ERROR_MESSAGE = 'Ensure all compulsory fields are attended to'
    ///

    const [category, setCategory] = useState(-1)
    const [categoryMessage, setCategoryMessage] = useState("")
    const [categoryName, setCategoryName] = useState("")

    const [countryId, setCountryId] = useState(advertState.getCountry())
    const [countryName, setCountryName] = useState("")
    const [countryMessage, setCountryMessage] = useState("")

    const [theState, setTheState] = useState(advertState.getStateModel())
    const [theStateOption, setTheStateOption] = useState('invalid')
    
    const [stateId, setTheStateId] = useState(advertState.getStates())
    const [stateMessage, setStateMessage] = useState("")
    const [stateName, setStateName] = useState(advertState.getStateName())
    ///
    const [theCountry] = useState(-1)
    
    const [LGAId, setTheLGAId] = useState(advertState.getLGA())
    const [lgaeMessage, setLGAMessage] = useState("")
    const [lgaName, setLgaName] = useState(advertState.getOurLgaName())
    
    const [theManufacturer, setTheManufacturer] = useState(advertState.getManufacturer())
    const [manufacturerMessage, setManufacturerMessage] = useState("")
    const [manufacturerName] = useState(advertState.getManufacturerName())
    
    const [modelMessage, setModelMessage] = useState("")   
    const [theModelId, setTheModelId] = useState(advertState.getModel())
    const [modelName, setModelName] = useState(advertState.getModelName())

    const [serieMessage, setSerieMessage] = useState("") 
    const [theSerieId, setTheSerieId] = useState(advertState.getSerie())
    const [serieName] = useState(advertState.getSerieName())

    const [trimMessage, setTrimMessage] = useState("")    
    const [theTrimId, setTheTrimId] = useState(advertState.getTrim())
    const [theTrimName] = useState(advertState.getTrimName())
    
    const [theFuelId, setFuelId] = useState(-1)
    const [theFuelName] = useState("")
    const [fuel] = useState(advertState.getFuels())
    const [fuelMessage, setFuelMessage] = useState("")
    
    const [theTransmissionId, setTransmissionId] = useState(-1)
    const [transmissionMessage, setTransmissionMessage] = useState("")
    const [theTransmissionName, setTheTransmissionName] = useState("")
    
    const [conditionMessage, setConditionMessage] = useState("")
    const [theConditionId, setTheConditionId] = useState(-1)
    const [theConditionName, setTheConditionName] = useState("")

    const [yearId, setYearId] = useState(-1)
    const [yearName, setYearName] = useState(advertState.getYear())
    const [yearMessage, setYearMessage] = useState("")

    const [colourMessage, setColourMessage] = useState("")
    const [theColourId, setColourId] = useState(-1)
    const [theColourName, setTheColourName] = useState("")

    const [mileage, setMileage] = useState(advertState.getMileage())
    const [mileageMessage] = useState("")

    const [chasisNo, setChasisNo] = useState(advertState.getChasisNo())
    const [chasisNoMessage, setChasisNoMessage] = useState("")
    // const [locationMessage, setLocationMessage] = useState("")

    const [priceMessage, setPriceMessage] = useState("")
    const [price, setPrice] = useState(Number(advertState.getPrice()))        

    const [theDescription, setTheDescription] = useState("")
    const [descriptionMessage, setDescriptionMessage] = useState(advertState.getDescription()) 

    //others
    const [theManufacturerNameMessage, setTheManufacturerNameMessage] = useState("")
    const [theModelNameMessage, setTheModelNameMessage] = useState("")
    const [theTrimNameMessage, setTheTrimNameMessage] = useState("")
    const [theEngineNameMessage, setTheEngineNameMessage] = useState("")
    const [imagePosition, setImagePositionMessage] = useState("")
    
     const [checking, setCheck] = useState(false)

    const [errMsgStyle, setErrMsgStyle] = useState('')
    const [advertImages, setAdvertImages] = useState([])
  
    const [type, setType] = useState("x")

    const [loading, setLoading] = useState(false)

    
    const [description, setDescriptionErrorMsg] = useState("") 

    const [errorMessage, setErrorMessage] = useState("")

    const onInVIew = useRef()
    const onResetVIew = useRef()
         
    useEffect(() => 
    {
       setErrMsgStyle('text-md text-red-600 font-bold')
       setErrorMessage("")
    //    advertState.setImagePosition(-1)
      //  console.log({ theTrimId, yearMessage, theCountry, category, theManufacturer, theDescription, theModelId, theTrimName, theTrimNameMessage})
      //  console.log(advertState.getColours())

       onInVIew.current = Math.random()*333
       setTimeout(() => 
       {
          onResetVIew.current = onInVIew.current
          // console.log(onInVIew.current)
          // console.log(onResetVIew.current)
          if(onInVIew.current === onResetVIew.current)
          {
             console.log("Yes")
          } else {
             console.log("NO")
          }
       }, 500)
    }, [])   

    // useEffect(() => 
    // {
    //    setCheck(checking)
    //    console.log("ggggggggggg")
    // }, [checking])

    useEffect(() => 
    {
        setTimeout(() => 
        {
            setErrorMessage("")
        }, 5000)
    }, [errorMessage])

    useEffect(() => 
    {

    }, [type, imagePosition])

    useEffect(() => 
    {

    }, [countryId, countryName])

    useEffect(() => 
    {

    }, [LGAId])

    useEffect(() => 
    {

    }, [yearId])

    useEffect(() => 
    {

    }, [theColourId])

    useEffect(() => 
    {

    }, [theFuelId])

    useEffect(() => 
    {
        
    }, [theDescription])

    useEffect(() => 
    {         
       let thePrice = currencyFormatter(price)     
       setPrice(Number(thePrice))  
    }, [price])
    
    const UpdateProductAdvert = async (option) => 
    {
        setCheck(true)
        await delay(2000)
        const datas = {
            country: Number(advertState.getCountry()), state: Number(advertState.getStates()),  lga: Number(advertState.getLGA()), category: Number(advertState.getCategory()),
            others: advertState.getOthers(), manufacturer: Number(advertState.getManufacturer()), model: Number(advertState.getModel()), trim: Number(advertState.getTrim()),
            theManufacturer:  advertState.getTheManufacturerName(), theModel: advertState.getTheModelName(), theTrim: advertState.getTheTrimName(),
            fuel: Number(advertState.getFuel()), colour: Number(advertState.getColour()), transmission: Number(advertState.getTransmission()), 
            condition: Number(advertState.getCondition()), location: advertState.getLocation(), id: advertState.getProductId(), slug: pam,
            chasis_no: advertState.getChasisNo(), price: advertState.getPrice(), description: advertState.getDescription(), mileage: advertState.getMileage(),
            images: advertImages, generation: Number(advertState.getGeneration()), serie: Number(advertState.getSerie()),
            draft: option, year: advertState.getYear()
        }
        console.log(datas)
        console.log(option)
        // setCheck(false)
        // return false
        const checkFields = allFields()
        if(checkFields === 'valid')
        {
            const data = {
                country: Number(advertState.getCountry()), state: Number(advertState.getStates()),  lga: Number(advertState.getLGA()), category: Number(advertState.getCategory()),
                others: advertState.getOthers(), manufacturer: Number(advertState.getManufacturer()), model: Number(advertState.getModel()), trim: Number(advertState.getTrim()),
                theManufacturer:  advertState.getTheManufacturerName(), theModel: advertState.getTheModelName(), theTrim: advertState.getTheTrimName(),
                fuel: Number(advertState.getFuel()), colour: Number(advertState.getColour()), transmission: Number(advertState.getTransmission()), 
                condition: Number(advertState.getCondition()), location: advertState.getLocation(), id: advertState.getProductId(), slug: pam,
                chasis_no: advertState.getChasisNo(), price: advertState.getPrice(), description: advertState.getDescription(), mileage: advertState.getMileage(),
                images: advertImages, serie: Number(advertState.getSerie()),
                draft: option, year: advertState.getYear()
            }
            console.log(data)
            // return 
            // `${process.env.URL}/api/advert/models/${id}`
            const response = await fetch(`${process.env.URL}/api/users/update`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user}`
              },
              body: JSON.stringify(data),
            });

            // Check if the response status is 200-299
            if (!response.ok) 
            {      
              const res = await response.json()
              if(res.status === 401 || res.status === 500)
              {
                redirect('/login')
              } 
            }                 

            if(response?.status === 200)
            {
              clearFields()
              clearFields()
              // return false
              router.push('/ads')
              setCheck(false)
            } else {
               setCheck(false)
               setErrorMessage(response?.data?.message)
               setTimeout(() => 
               {
                 setErrorMessage("")
               }, 5000)
            }
            // let endPoint = `${userType}/update`
            // let ApiUrl = `${BASE_URL}${endPoint}`
 
        } else {
            setCheck(false)
            setErrorMessage(ERROR_MESSAGE)
            setTimeout(() => 
            {
                setErrorMessage("")
            }, 5000)
            return false
        }
    }

    const clearFields = () => 
    {    
        advertState.setProductId(-1)
        advertState.setOnEdit("no")
        advertState.setCountry(-1)
        advertState.setCountryName("")
        advertState.setStates(-1)
        advertState.setStateName("")
        advertState.setLGA(-1)
        advertState.setLgaName("")
        advertState.setOurLgaName("")
        advertState.setCategory(-1)
        advertState.setCategoryName("")
        advertState.setManufacturer(-1)
        advertState.setManufacturerName("")
        advertState.setModel(-1)
        advertState.setModelName("")
        advertState.setTrim(-1)
        advertState.setTrimName("")
        advertState.setColour(-1)
        advertState.setColourName("")
        advertState.setYear("x")
        advertState.setYearName("")
        advertState.setTransmission(-1)
        advertState.setTransmissionName("")
        advertState.setCondition(-1)
        advertState.setConditionName("")
        advertState.setFuel(-1)
        advertState.setFuelName("")
        advertState.setMileage("")
        advertState.setLocation("")
        advertState.setChasisNo("")
        advertState.setDescription("")
        advertState.setPrice("")
        advertState.setOthers("no")
        advertState.setTheManufacturerName("")
        advertState.setTheModelName("")
        advertState.setTheTrimName("")
        advertState.setImagePosition(-1)
        advertState.setSaveOption("")
        //        
        advertState.setTheGenerationName("")
        advertState.setTheSerieName("")
    }

    const allFields = () => 
    {
        let validity = 'valid'
        if(advertState.getCountry() === -1){ setCountryMessage(COUNTRY_MESSAGE); validity = 'invalid'; console.log("1") }
        if(advertState.getStates() === -1){ setStateMessage(STATE_MESSAGE); validity = 'invalid'; console.log("2")  }
        if(advertState.getLGA() === -1){ setLGAMessage(LGA_MESSAGE); validity = 'invalid'; console.log("211")  }
        if(advertState.getCategory() === -1){ setCategoryMessage(CATEGORY_MESSAGE); validity = 'invalid'; console.log("3")  }
        if(advertState.getManufacturer() === -1){ setManufacturerMessage(MANUFACTURER_MESSAGE); validity = 'invalid'; console.log("4")  }
        if(advertState.getModel() === -1){ setModelMessage(MODEL_MESSAGE); validity = 'invalid'; console.log("5")  }
        // if(advertState.getGeneration() === -1){ setGenerationMessage(GENERATION_MESSAGE); validity = 'invalid' }
        // if(advertState.getSerie() === -1){ setSerieMessage(SERIE_MESSAGE); validity = 'invalid' }
        // if(advertState.getTrim() === -1){ setTrimMessage(TRIM_MESSAGE); validity = 'invalid' }

        if(advertState.getFuel() === -1){ setFuelMessage(FUEL_MESSAGE); validity = 'invalid'; console.log("10")  }
        if(advertState.getYear() === "x"|| advertState.getYear() === -1){ setYearMessage("Select Year"); validity = 'invalid'; console.log("11")  }
        if(advertState.getColour() === -1){ setColourMessage(COLOUR_MESSAGE); validity = 'invalid'; console.log("12")  }
        if(advertState.getTransmission() === -1){ setTransmissionMessage(TRANSMISSION_MESSAGE); validity = 'invalid'; console.log("13")  }
        if(advertState.getCondition() === -1){ setConditionMessage(CONDITION_MESSAGE); validity = 'invalid'; console.log("14")  }
        // if(advertState.getMileage() === ""){ setMileageMessage(MILEAGE_MESSAGE); validity = 'invalid' }
        // if(advertState.getLocation() === ""){ setLocationMessage(LOCATION_MESSAGE); validity = 'invalid'; console.log("15")  }
        // if(advertState.getChasisNo() === ""){ setChasisNoMessage(MILEAGE_MESSAGE); validity = 'invalid' }
        if(advertState.getPrice().toString() === "" || advertState.getPrice().toString() === "0" || advertState.getPrice() === 0){ setPriceMessage(PRICE_MESSAGE); validity = 'invalid'; console.log("16")  }
        if(advertState.getDescription() === "" || advertState.getDescription() === "<p><br></p>" || advertState.getDescription() === "<p></p>"){ setDescriptionMessage(DESCRIPTION_MESSAGE); validity = 'invalid'; console.log("17")  }
        return validity
    } 

     const [productCategories, setProductCategories] = useState(advertState.getCategories())
     const [productCountryes, setProductCountries] = useState(advertState.getCountries())
     const [productStates, setProductStates] = useState(advertState.getStatess())
     const [productLGA, setProductLGA] = useState(advertState.getLGAS())
     const [productManufacturer, setProductManufacturer] = useState(advertState.getManufacturers())
     const [productModels, setProductModels] = useState(advertState.getModels())
     const [productGenerations, setProductGeneration] = useState(advertState.getGenerations())
    //  const [productYear, setProductYear] = useState(advertState.getCategories())
     const [productSeries, setProductSeries] = useState(advertState.getSeries())
     const [productTrim, setProductTrim] = useState(advertState.getTrims())
     const [productSpecificationDetail, setProductSpecificationDetail] = useState(advertState.getProductDetail())
     const [productFuel, setProductFuel] = useState(advertState.getFuels())
     const [productTransmission, setProductTransmission] = useState(advertState.getTransmissions())
     const [productCondition, setProductCondition] = useState(advertState.getConditions())
     const [productColour, setProductColour] = useState(advertState.getColours())
     const [openSpecification, setOpenSpecification] = useState(false)
     const [loaded, setLoaded] = useState(false)
     const [retrieved, setRetrieve] = useState(false)


    useEffect(() => 
    {

    }, [stateId, stateName])

    useEffect(() => 
    {
        if(theManufacturer === -1)
        {
            setProductSpecificationDetail([])
            advertState.setProductDetail([])
        }
    }, [theManufacturer])

    useEffect(() => 
    {
        if(theModelId === -1)
        {
            setProductSpecificationDetail([])
            advertState.setProductDetail([])
        }
    }, [theModelId])

    useEffect(() => 
    {
        if(theSerieId === -1)
        {
            setProductSpecificationDetail([])
            advertState.setProductDetail([])
        }
    }, [theSerieId])

    useEffect(() => 
    {
        if(theTrimId === -1)
        {
            setProductSpecificationDetail([])
            advertState.setProductDetail([])
        }
    }, [theTrimId])

     useEffect(() => 
     {
     }, [productStates, productLGA, productModels, productGenerations])
         
    const getStates = async (id) => 
    {
      const result = await fetch(`${process.env.URL}/api/advert/states/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        }
      });

      // Check if the response status is 200-299
      if (!result.ok) 
      {
        // throw new Error(`HTTP error! status: ${result.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }         
      }
      

      const response = await result.json();
      setTimeout(() => 
      {                
        setProductStates(response?.data)
        advertState.setStatess(response?.data)
        setRetrieve(false)
      }, 500)       
    }

    const getLGA = async (id) => 
    {
      const result = await fetch(`${process.env.URL}/api/advert/lgas/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        }
      });

      // Check if the response status is 200-299
      if (!result.ok) 
      {
        // throw new Error(`HTTP error! status: ${result.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }         
      }

      const response = await result.json();

      setTimeout(() => 
      {                
         setProductLGA(response?.data)
         advertState.setLGAS(response?.data)
         setRetrieve(false)
      }, 500)      
    }

    const getModels = async (id) => 
    {
      const result = await fetch(`${process.env.URL}/api/advert/models/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        }
      });

      // Check if the response status is 200-299
      if (!result.ok) 
      {
        // throw new Error(`HTTP error! status: ${result.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }         
      }

      const response = await result.json();

      setTimeout(() => 
      {                
         setProductModels(response?.data)
         advertState.setModels(response?.data)
         setRetrieve(false)
      }, 500)       
    }    

    const getProductGenerationSeries = async (id) => 
    {
      const result = await fetch(`${process.env.URL}/api/advert/series-with-generations/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        }
      });

      // Check if the response status is 200-299
      if (!result.ok) 
      {
        // throw new Error(`HTTP error! status: ${result.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }         
      }

      const response = await result.json();

      setTimeout(() => 
      {                
         setProductSeries(response?.data)
         advertState.setSeries(response?.data)
         setRetrieve(false)
      }, 500)      
    }  
    
    const getProductTrim = async (model, serie) => 
    {
      const result = await fetch(`${process.env.URL}/api/advert/trim/${theModelId}/${serie}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        }
      });

      if (!result.ok) 
      {
        // throw new Error(`HTTP error! status: ${result.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }         
      }

      const response = await result.json();

      setTimeout(() => 
      {                
         setProductTrim(response?.data)
         advertState.setTrims(response?.data)
         setRetrieve(false)
      }, 500)        
    }

    const getProductSpecificationDetail = async (trim) => 
    {
      const result = await fetch(`${process.env.URL}/api/advert/specification-detail/${trim}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user}`
        }
      });

      if (!result.ok) 
      {
        // throw new Error(`HTTP error! status: ${result.status}`);
        const res = await result.json()
        if(res.status === 401 || res.status === 500)
        {
          redirect('/login')
        }         
      }

      const response = await result.json();

      setTimeout(() => 
      {               
         setProductSpecificationDetail(response?.data)
         advertState.setProductDetail(response?.data)
         setRetrieve(false)
      }, 500)        
    }    


  return (
    <>
      {
        ((isLoading === false) && ((completed === "no") || (completed === ""))) &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <ClipLoader color="#36d7b7" size={50} loading={true} /> 
         </div>
      }
      {
        ((isLoading === true) && ((completed === "no") || (completed === ""))) &&
         <div 
           className="container d-flex justify-content-center align-items-center p-4 text-gray-500" 
           style={{ height: '500px' }}
         >
           <ClipLoader color="#36d7b7" size={50} loading={true} /> 
         </div>
      }  
      {   ((isLoading === false) && (completed === "yes")) &&  
        <>   
          <div 
            className="container p-5"
            style={{ backgroundColor: '#dbf9ec' }}
          >

          </div>
          <div 
            className="container"
          >
          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-10 pt-4"
            >   
            <SelectCountryy 
                countries={data?.['country']}
                selectedCountry={advertState.getCountryName()} 
                edit={false}  
                placeholder={"- Select Country -"} 
                onChange={
                  (selectedX, cId) => 
                  {
                    if(cId != -1)
                    {
                      setCountryName(selectedX)
                      setCountryId(cId)
                      setCountryMessage("")
                      setTheStateId(-1)
                      setTheLGAId(-1)
                      advertState.setStates(-1)
                      advertState.setLGA(-1)
                      getStates(cId)
                      setRetrieve(true)
                      // setTheStateOption('reset-state')
                    } else {
                        setCountryId(-1)
                        setTheState([])
                        setCountryMessage(COUNTRY_MESSAGE)
                    }
                    }
                  } 
              />
              
              { countryMessage && <Message msg={COUNTRY_MESSAGE} status={errMsgStyle} /> }
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2 px-1"
          >
            <div 
              className="col-12 col-md-5"
            >
                <SelectState       
                  selectedCountry={advertState.getCountry()}                                
                  states={productStates}
                  selectedState={advertState.getStates()}
                  selectedStateName={stateName}
                  onChange={
                    (name, id) => 
                    {
                      if(id != -1)
                      {        
                        setTimeout(() => 
                        {                                                           
                          setStateMessage("")
                          setTheStateId(id)
                          setTheLGAId(-1)
                          setLgaName("")
                          setStateName(name)
                          getLGA(id) 
                          setRetrieve(true)
                        }, 100)
                      } else {   
                        setTimeout(() => 
                        {                                                      
                          setTheStateId(-1)         
                          setTheLGAId(-1)     
                          setLgaName("")                                
                          setStateMessage(STATE_MESSAGE)
                        }, 100)              
                      }
                    }
                  } 
                />
                { stateMessage && <Message msg={STATE_MESSAGE} status={errMsgStyle} /> }                                             
            </div>
            <div 
              className="col-12 col-md-5"
            >
                <SelectLga      
                  selectedCountry={advertState.getCountry()} 
                  selectedState={advertState.getStates()}
                  selectedLGAName={lgaName}                              
                  lgas={productLGA}
                  onChange={
                    (name, id) => 
                    {  
                      setTimeout(() => 
                      {                                                             
                        if(id != -1)
                        {                                            
                          setTheLGAId(id)
                          setLGAMessage("")
                        } else {              
                          setTheLGAId(-1)  
                          setLGAMessage(LGA_MESSAGE)                                                                 
                        }
                      }, 100)
                    }
                  } 
                />
              { lgaeMessage && <Message msg={LGA_MESSAGE} status={errMsgStyle} /> }       
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center"
          >
            <div 
              className="col-12 col-md-5"
            >
                <SelectManufacturer              
                  selectedManufacturer={theManufacturer}   
                  selectedManufacturerName={manufacturerName}                      
                  manufacturers={productManufacturer}
                  onChange={
                  (name, id) => 
                  {              
                    if(id != -1)
                    {
                      setTimeout(
                        () => {                     
                          setTheManufacturer(id)
                          setManufacturerMessage("")
                          setTheModelId(-1)
                          setTheSerieId(-1)
                          setTheTrimId(-1)
                          getModels(id) 
                          setRetrieve(true)
                        }, 100)
                    } else {   
                        setTimeout(
                        () => 
                        {                                              
                          setTheManufacturer(-1)
                          setTheModelId(-1)
                          setTheSerieId(-1)
                          setTheTrimId(-1)
                          setManufacturerMessage(MANUFACTURER_MESSAGE)
                        }, 100)
                    }
                    }
                  } 
                />
                { manufacturerMessage && <Message msg={MANUFACTURER_MESSAGE} status={errMsgStyle} /> }
            </div>
            <div 
              className="col-12 col-md-5"
            >
                <SelectModel                                        
                  models={productModels}
                  selectedManufacturer={theManufacturer}
                  selectedModelName={modelName}
                  selectedModel={theModelId}
                  onChange={
                    (name, id) => 
                    {
                      if(id != -1)
                      {
                        setTimeout(
                        () => {                     
                          setTheModelId(id)
                          setTheSerieId(-1)
                          setTheTrimId(-1)
                          setModelMessage("")        
                          setYearId(-1)         
                          setYearName("")
                          getProductGenerationSeries(id)
                          setRetrieve(true)
                        }, 100)
                        } else {
                          setTimeout(() => 
                          {                                                
                            setTheModelId(-1)
                            setTheSerieId(-1)
                            setTheTrimId(-1)        
                            setYearId(-1)         
                            setYearName("")
                            setModelMessage(MODEL_MESSAGE)
                          }, 100)
                        }
                      }
                    } 
                />
                { modelMessage && <Message msg={MODEL_MESSAGE} status={errMsgStyle} /> }         
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-10 pt-4"
            >
                <SelectYear
                  selectedManufacturer={theManufacturer} 
                  selectedModel={theModelId}
                  selectedYearName={yearName}
                  selectedYear={Number(advertState.getYear())}
                  years={years}
                  onChange={
                    (name, id) => 
                    {              
                      if(id != -1)
                      {
                        setTimeout(
                        () => 
                        {           
                          setYearMessage("")          
                          setYearId(id)         
                          setYearName(name)
                        }, 100)
                      } else {
                        setTimeout(
                        () => {                   
                          setYearId(-1)         
                          setYearName("")
                          setYearMessage(YEAR_MESSAGE)  
                        }, 100)
                        }
                    }
                  } 
                />
                { yearMessage && <Message msg={yearMessage} status={errMsgStyle} /> }          
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center"
          >
            <div 
              className="col-12 col-md-5"
            >
                <SelectSeries
                  selectedManufacturer={theManufacturer} 
                  selectedModel={theModelId}
                  series={productSeries}
                  selectedSerieName={serieName}
                  onChange={
                    (name, id) => 
                    {              
                      if(id != -1)
                      {
                        setTimeout(
                        () => 
                        {           
                          setSerieMessage("")          
                          setTheSerieId(id)
                          setTheTrimId(id)
                          setProductSpecificationDetail([])
                          advertState.setProductDetail([])
                          // setProductTrim([])
                          getProductTrim(theModelId, id)
                          setRetrieve(true)
                        }, 100)
                      } else {
                        setTimeout(
                        () => {                    
                          setTheSerieId(-1)
                          setTheTrimId(-1)
                          setProductSpecificationDetail([])
                          advertState.setProductDetail([])
                          // setProductTrim([])
                          setSerieMessage(TRIM_MESSAGE)
                        }, 100)
                      }
                    }
                  } 
                />
                {/* { serieMessage && <Message msg={SERIE_MESSAGE} status={errMsgStyle} /> } */}          
            </div>
            <div 
              className="col-12 col-md-5"
            >
                <SelectTrim
                  selectedManufacturer={theManufacturer}                         
                  selectedModel={theModelId}
                  selectedSerie={theSerieId}
                  trims={productTrim}
                  selectedTrimName={theTrimName}
                  onChange={
                  (name, id) => 
                  {              
                    if(id != -1)
                    {
                      setTimeout(
                        () => 
                        {           
                          setTrimMessage("")  
                          setTheTrimId(id)
                          // setTheEquipment(-1)
                          setRetrieve(true) 
                          getProductSpecificationDetail(id)
                        }, 100)
                    } else {   
                      setTimeout(() => 
                      {                 
                        setTheTrimId(-1)
                        // setTheEquipment(-1)
                        setTrimMessage(TRIM_MESSAGE)
                      }, 100)
                    }
                  }
                  } 
                />
                {/* { trimMessage && <Message msg={TRIM_MESSAGE} status={errMsgStyle} /> } */}         
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center"
            style={{ marginBottom: '-10px' }}
          >
            <div 
              className="col-12 col-md-10 mt-4"
            >

                            {
                                
                                (theManufacturer != -1 || theModelId != -1 || theSerieId != -1 || theTrimId != -1) && productSpecificationDetail?.length > 0 &&
                                <div 
                                    className="w-100 d-flex md:flex gap-0 md:gap-10 justify-center item-center"
                                >
                                    <span
                                        className="py-4 px-5 bg-primary shadow border border-2 rounded-3 text-white cursor-pointer"
                                        onClick={
                                          () => {
                                            setOpenSpecification(true)
                                          }
                                        }
                                    >
                                        View Spcifications
                                    </span>
                                </div>
                            }         
          </div></div>

          {/* <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-5 bg-light border p-3"
            >
              Column 1 (Centered Grid)
            </div>
            <div 
              className="col-12 col-md-5 bg-light border p-3"
            >
              Column 2 (Centered Grid)
            </div>
          </div> */}

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-10 pt-4"
            >
                <SelectFuel
                  fuel={productFuel} 
                  selectedFuelName={advertState.getFuelName()}
                  onChange={                                        
                    (name, id) => 
                    {              
                      if(id != -1)
                      {
                        setTimeout(
                        () => {                     
                          setFuelId(id)
                          setFuelMessage("")
                        }, 100)
                      } else {
                        setTimeout(
                          () => {                          
                            setFuelId(-1)
                            setFuelMessage(FUEL_MESSAGE)
                          }, 100)
                      }
                    }
                  } 
                />
                { fuelMessage && <Message msg={fuelMessage} status={errMsgStyle} /> }           
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-5"
            >
                <SelectColor
                  selectedColour={theColourId}
                  selectedColourName={advertState.getColourName()}
                  colours={productColour} 
                  onChange={                                        
                  (name, id) => 
                  {              
                    if(id != -1)
                    {
                      setTimeout(
                        () => {          
                          setColourMessage("")           
                          setColourId(id)
                        }, 100)
                    } else {
                      setTimeout(
                        () => {                          
                        setColourId(-1)
                        setColourMessage(COLOUR_MESSAGE)
                        }, 100)
                    }
                    }
                  } 
                />
                { colourMessage && <Message msg={colourMessage} status={errMsgStyle} /> }           
            </div>
            <div 
              className="col-12 col-md-5"
            >
                <SelectTransmission
                  transmissions={productTransmission} 
                  selectedTransmission={theTransmissionId}
                  selectedTransmissionName={advertState.getTransmissionName()}
                  onChange={                                        
                  (name, id) => 
                  {              
                    if(id != -1)
                    {
                      setTimeout(
                        () => {                     
                          setTransmissionId(id)
                          setTransmissionMessage("")
                        }, 100)
                    } else {
                      setTimeout(
                        () => {                          
                          setTransmissionId(-1)
                          setTransmissionMessage(TRANSMISSION_MESSAGE)
                        }, 100)
                    }
                  }
                  } 
                />
                { transmissionMessage && <Message msg={transmissionMessage} status={errMsgStyle} /> }                    
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-5"
            >
                <SelectCondition
                  selectedCondition={theConditionId}
                  selectedConditionName={advertState.getConditionName()}
                  conditions={productCondition} 
                  onChange={                                        
                  (name, id) => 
                  {              
                    if(id != -1)
                    {
                      setTimeout(
                      () => {                     
                        setTheConditionId(id)
                        setConditionMessage("")
                      }, 100)
                    } else {
                    setTimeout(
                      () => {                          
                      setTheConditionId(-1)
                      setConditionMessage(CONDITION_MESSAGE)
                      }, 100)
                    }
                  }
                } 
              />
              { conditionMessage && <Message msg={conditionMessage} status={errMsgStyle} /> }          
            </div>
            <div 
              className="col-12 col-md-5"
            >  
                <label 
                  htmlFor="customInput" 
                  className="form-label text-secondary fw-bold"
                >
                  Mileage
                </label>
                  <input 
                    type="text" 
                    defaultValue={mileage}
                    className="form-control typein" id="customInput" 
                    style={{ borderColor: '#c9c6c6' }}
                                            onChange={(e) => 
                                            {
                                                let selected = Number(e.target.value)
                                                setMileage(selected)
                                                advertState.setMileage(selected)
                                            }}
                  />    
                  { mileageMessage && <Message msg={MILEAGE_MESSAGE} status={errMsgStyle} /> }       
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-5"
            >  
                <label 
                  htmlFor="customInput" 
                  className="form-label text-secondary fw-bold"
                >
                  Chasis No
                </label>
                  <input 
                    type="text" 
                    defaultValue={(chasisNo === "Not specified") ? '' : chasisNo}
                    className="form-control typein" id="customInput" 
                    style={{ borderColor: '#c9c6c6' }}
                                            onChange={(e) => 
                                            {
                                                let selected = e.target.value
                                                setChasisNo(selected)
                                                advertState.setChasisNo(selected)
                                            }}
                                            onBlur={(e) => 
                                            {
                                                let selected = e.target.value
                                                if(selected === "" || selected === undefined || selected === null)
                                                {
                                                    setChasisNoMessage(CHAISIS_NO_MESSAGE)
                                                }
                                            }}
                  />   
                  {/* { chasisNoMessage && <Message msg={CHAISIS_NO_MESSAGE} status={errMsgStyle} /> } */}
            </div>
            <div 
              className="col-12 col-md-5"
            >  
                <label 
                  htmlFor="customInput" 
                  className="form-label text-secondary fw-bold"
                >
                  Amount
                </label>
                  <input 
                    defaultValue={advertState.getPrice()}
                    className="form-control typein" id="customInput"
                    type='number' name="price" placeholder="Enter Price" 
                    style={{ borderColor: '#c9c6c6' }}
                                            onChange={(e) => 
                                                {
                                                    let selected = e.target.value
                                                    if(selected.toString() === "" || selected === undefined || selected === null)
                                                    {
                                                        advertState.setPrice("")
                                                        setPrice(-1)
                                                        setPriceMessage(PRICE_MESSAGE)
                                                    } else {
                                                        advertState.setPrice(selected)
                                                        setPrice(Number(selected))
                                                        setPriceMessage("")                                           
                                                    }
                                                }
                                            }
                                            onBlur={(e) => 
                                              {
                                                    let selected = Number(e.target.value)
                                                    console.log(selected)
                                                    if(selected === 0 || selected.toString() === "" || selected === undefined || selected === null)
                                                    {
                                                        advertState.setPrice(-1)
                                                        setPrice(-1)
                                                        setPriceMessage(PRICE_MESSAGE)
                                                    } else {
                                                        advertState.setPrice(selected)
                                                        setPrice(Number(selected))
                                                        setPriceMessage("")                                      
                                                    }
                                                }
                                            }
                  />
                  { priceMessage && <Message msg={priceMessage} status={errMsgStyle} /> }
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-10 pt-4"
            >
              <ProductDescriptioinEditor 
                data={theDescription}
                customOnChange={
                  (content) => {
                    setTimeout(() => 
                    {                                                    
                      if(content?.length === 0 || content === "" || content === "<p><br></p>" ||  content === "<p></p>")
                      {                              
                        setTheDescription("")
                        advertState.setDescription("")
                        setDescriptionMessage(DESCRIPTION_MESSAGE)
                      } else {                                                    
                        setTheDescription(content)
                        setDescriptionMessage("")
                        advertState.setDescription(content)
                      }
                    }, 100)
                  }
                }  
              />
              { (descriptionMessage?.length === 0 || descriptionMessage === "" || descriptionMessage === "<p><br></p>" ||  descriptionMessage === "<p></p>") && <Message msg={descriptionMessage} status={errMsgStyle} /> }
            </div>
          </div>

          <div className="flex justify-content-center align-content-center"
            style={{ marginTop: '70px' }}
          >
          <div className="dropdown hover-dropdown d-inline-block">
              { 
                 (advertState.getOnEdit() === "UA") &&

                  <button className={`btn btn-primary d-flex align-items-center gap-2 p-3`} 
                    type="button" 
                    id="hoverMenuButton" 
                    data-bs-toggle="dropdown" 
                    data-bs-auto-close="outside" 
                    aria-expanded="false"
                    onClick={
                      () => {
                         UpdateProductAdvert('update')
                      }
                    }
                  >
                    <span>Update Advert</span>
                  </button>
              }                                    
              {
                 (advertState.getOnEdit() === "UD") && <>
                  <button className={`btn btn-primary ${ !checking ? 'dropdown-toggle' : ''} d-flex align-items-center gap-2 p-3`} 
                    type="button" 
                    id="hoverMenuButton" 
                    data-bs-toggle="dropdown" 
                    data-bs-auto-close="outside" 
                    aria-expanded="false"
                  >
                    <span>
                      { checking === true ? <BeatLoader size={8} color="white" className="py-1" /> : "Update"}
                      {/* { !checking &&
                          <svg 
                            className="fill-current h-4 w-4 text-white mt-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"
                          >
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/> 
                          </svg>
                      } */}
                    </span>
                    {/* <i className="bi bi-chevron-down btn-icon"></i> */}
                  </button>

                  {/* <!-- Primary Dropdown Menu --> */}
                  <ul className="dropdown-menu shadow" aria-labelledby="hoverMenuButton">
                    <li
                      onClick={() => {
                        UpdateAdvert('update')
                      }}
                    >
                      <a className="dropdown-item" >Publish Advert</a>
                    </li>
                    <li
                      onClick={() => {
                        UpdateAdvert('draft')
                      }}
                    >
                      <a className="dropdown-item" href="#">Save Advert in Draft</a>
                    </li>
                  </ul>
                  </>
               }
            </div>
          </div>

          <div 
            className="d-flex flex-column flex-lg-row gap-3 justify-content-center mb-2"
          >
            <div 
              className="col-12 col-md-10 pt-4"
            >
                            {  errorMessage && 
                                <div 
                                    className="border-2 border-red-400 w-full p-5 mt-5"
                                >
                                    <Message msg={errorMessage} status={errMsgStyle} />
                                </div>  
                            }
            </div>
            </div>


            <div className="p-1" style={{ marginBottom: '80px' }}></div>
                        
                                                                          
          </div>
        </>
      }


    { retrieved && <Retrieval onClick={ () => setRetrieve(false) } isModalOpen={retrieved} /> }

    {
      openSpecification && <Specification
         onClick={
          () => {
            setOpenSpecification(false)
          }
        } 
        openSpecification={openSpecification}
        detail={productSpecificationDetail}
      />
    }      

    </>
  );
}
