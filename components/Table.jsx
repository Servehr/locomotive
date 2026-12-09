import { Icons } from '@/util/Icons';
import { getCoreRowModel, useReactTable, flexRender, getPaginationRowModel } from '@tanstack/react-table';
import './css/product.css'

import { useState } from 'react';


export const Table = ({ data, columns, headerNavigation=true, visible, showFooter = false, removeHeader, showNavigation = false, searchPlaceHolder = '', headerColor, space, from='nothing', headerTextColor, pageNos, onClick, searchTerm }) => 
{
    const [openModal, setOpenModal] = useState(false)

    const page = (from === 'dashboard') ? space : 'mb-7'
    
    const table = useReactTable(
        {
            data,
            columns,
            getCoreRowModel: getCoreRowModel(),
            getPaginationRowModel: getPaginationRowModel(),
            manualPagination: true,
            initialState: {
                columnVisibility: visible,
            },
        },
    );
   
    return (
        <>
            <div className={`flex my-1 gap-5 ${page}`}>
              {
                  showNavigation ? (
                      <>
                            {   headerNavigation &&(
                                        <>
                                                <div className="position-relative bg-white col-3 col-md-2">
                                                    <select
                                                        value={table.getState().pagination.pageSize}
                                                        onChange={(e) => {
                                                            table.setPageSize(Number(e.target.value));
                                                        }} className="appearance-none w-full py-1 pl-3 md:pr-20 pr-14 bg-white" name="whatever" id="frm-whatever">
                                                        {pageNos?.map((pageSize) => (
                                                            <option key={pageSize} value={pageSize}
                                                                    onClick={() => {
                                                                        onClick(pageSize)
                                                                    }}
                                                            >
                                                                {pageSize}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <div className="pointer-events-none absolute right-0 top-0 bottom-0 flex items-center px-2 text-gray-700">
                                                        <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                                        </svg>
                                                    </div>
                                                </div>
                                                <div 
                                                    className='col-span-7 md:col-span-9 flex justify-center items-center'
                                                >
                                                    <input  
                                                           className="w-full rounded-md p-3 bg-gray-100 bg-opacity-75 rounded focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 leading-8 transition-colors duration-200 ease-in-out" 
                                                           type="email" name="email" id="email" placeholder="Enter Email" 
                                                           onChange={(e) => {
                                                              let value = e.target.value
                                                              searchTerm(value)
                                                           }}
                                                      />
                                                </div>
                                                <div 
                                                        className="col-span-2 md:col-span-1"
                                                >
                                                    <button className="py-2 px-6 md:mr-0 text-white rounde" onClick={() => setOpenModal(!openModal)}>
                                                        <Icons iconName={'download'} width={6} height={6} color='red' />
                                                    </button>
                                                </div>
                                        </>
                                )
                            }
                      </>
                  ) : null
              }
            </div>

            <div 
                className='flex w-100 pb-10 shadow mb-10 h-auto'
            >
                <table className="w-100 table table-striped align-top">
                    { 
                      !removeHeader && 
                        <thead className="bg-light border border-info">
                        {
                            table.getHeaderGroups().map((headerGroup) => (
                                <tr 
                                  key={headerGroup.id} 
                                  className={`px-5 py-1 text-left text-black ps-5 fs-7 uppercase tracking-wider`}
                                >
                                    {
                                        headerGroup.headers.map((header) => (
                                            <th key={header.id} className="px-6 py-2 fw-bold text-black ps-3 pe-2" style={{backgroundColor: headerColor, color: headerTextColor, fontSize: '1p4x'  }}>
                                                { header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())  }
                                            </th>
                                        ))
                                    }
                                </tr>
                            ))
                        }
                        </thead>
                    }
                    
                    <tbody>
                      {
                        table.getRowModel().rows.map((row, index) => (
                          <tr key={index+Math.random()*33*919} 
                            className={`px-5 ps-3 tableRow  ${row.index % 2 === 0 ? 'bg-info' : 'bg-secondary'}`}
                          >
                            {
                              row.getVisibleCells().map((cell) => (
                                <td className={`whitespace-nowrap px-6 py-3 ps-3 ${(cell.column.columnDef.meta)?.cellClassName}`} key={cell.id} style={{
                                    width: cell.column.getSize(), fontSize: '8px'
                                  }}
                                >
                                   <span style={{ fontSize: '10px' }}>{ flexRender(cell.column.columnDef.cell, cell.getContext()) }</span>
                                </td>
                              ))
                            }
                          </tr>
                        ))
                      }
                    </tbody>
                    {
                        showFooter ? (
                            <tfoot className="border-t bg-gray-50 p-3">
                                {
                                    table.getFooterGroups().map((footerGroup) => (
                                        <tr key={footerGroup.id} className='fs-7'>
                                            {
                                                footerGroup.headers.map((header) => (
                                                <th key={header.id} colSpan={header.colSpan} className='p-4' style={{ fontSize: '10px' }}>
                                                    {   header.isPlaceholder ? null: flexRender(header.column.columnDef.footer, header.getContext())}
                                                </th>
                                            ))
                                            }
                                        </tr>
                                        ))
                                }
                            </tfoot>
                        ) : null
                    }
                </table>
            </div>
        </>
    );
   };