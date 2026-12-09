 import Link from 'next/link'
import React from 'react'

export default function Category({ data }) 
{

  return (  
        <div className='shadow'>            
            <h4 
                className="font-semibold px-4 mb-1 text-white py-3 bg-secondary"
                style={{ borderTopRightRadius: '1rem' }}
            >
                Categories
            </h4>     
            <ul 
                className="gap-1 md:flex flex-col justify-between px-2 pt-2 list-group pb-3 pt-2"
            >
                {
                    data?.map((category, idx) => 
                    (
                        <li 
                            key={idx} 
                            className='border-b-2 list-group-item'
                        >
                            <Link
                                href={`/x-x-x/${category.hash}`}
                                className="py-1 duration-300 transition flex items-center justify-between cursor-pointer rounded-lg"
                            >
                                {/* md:justify-center md:gap-5 */}
                                <div 
                                    className="flex gap-3 items-center"
                                >
                                    <img 
                                        src={`${category.icon}`} 
                                        className='mt-1' alt="" 
                                        style={{width: "17px", height: "17px"}} />

                                    <p 
                                        className=""
                                    >
                                        {category.name}
                                    </p>
                                </div>

                                <div 
                                    className="font-semibold flex relative gap-5 d-flex align-items-end ms-3"
                                >
                                    <span 
                                        style={{fontSize: "13px"}} 
                                        className="bg-info bg-gradient ms-auto px-2 py-1 font-bold rounded-pill"
                                    >
                                        {category.products_count}
                                    </span>
                                </div>
                            </Link>
                        </li>
                    ))
                }
            </ul>
        </div>
  )
}
