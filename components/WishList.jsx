"use client"

import toast from "react-hot-toast"


export default function WishList({ productId, data, onClick, token }) 
{
  // let result = data?.filter((product) => Number(product?.product_id) === Number(productId))
  // let isWishList = (result?.length > 0) ? "yes" : "no"

  const AddToWishList = async () => 
  {
    if(!token)
    {
       toast.error('Login to add wishlist',
        {
            position: "bottom-center",
            style: customStyle
        },
       );       
    } else {
          
        // let ApiUrl = '/api/users/wish-list'
        // await api.post(ApiUrl, { product_id: productId })
        // .then((response) => 
        // {
        //   if(response?.data?.status === 200)
        //   {
        //       toast.success(response?.data?.message, {
        //         position: "top-center",
        //       });                     
        //   } else {
        //       toast.error(response?.message,
        //         {
        //             position: "bottom-center",
        //             style: customStyle
        //         },
        //       );                  
        //   }          
        //   onClick('')
        // })
    }      
  }

  const customStyle = 
  {
    backgroundColor: "red",
    color: "#FFFFFF",
    fontWeight: "bold"
  };


  return (
        <>
            {
                // ((data?.length === 0) || (data?.length === undefined) || (data?.length === null)) && 
                <div 
                      className={`bg-primary text-danger z-4 p-1 md:p-2 rounded-3 position-absolute position-fixed top-50 start-0 right-md-5`}
                      onClick={() => 
                      {
                        AddToWishList()
                      }}
                      // style={{ zIndex: 999 }}
                  >
                    <svg className="w-5 h-5 md:w-7 md:h-7 text-white" viewBox="0 0 24 24">
                        <path fill="white" d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
                    </svg>
                  </div>
            }
           {/*  {
               data && (data?.length > 0) && <div 
                      className={`${((isWishList === "yes") ? 'bg-green-600 border-2 border-green-100' : ' bg-blue-300 border-2 border-blue-100')} text-pink-500 z-4 hover:text-pink-600 p-1 md:p-2 rounded-full absolute top-2 right-2 md:top-5 md:right-5 hover:bg-green-800`}
                      onClick={() => {
                        AddToWishList()
                      }}
                  >
                    <svg className="w-5 h-5 md:w-7 md:h-7" viewBox="0 0 24 24">
                        <path fill="white" d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
                    </svg>
                  </div>
            } */}
        </>
    )
}
