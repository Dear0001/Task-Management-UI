'use client'
import React, { useEffect, useState } from 'react'


export default function EditProject() {
  const [isChecked, setIsChecked] = useState(true);

  useEffect(() => {
    console.log(`Checkbox is ${isChecked ? 'checked' : 'unchecked'}`);
  }, [isChecked]);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <main>
         <div>
             <button className="text-xl text-blue-600 rounded-md w-40 h-14 flex items-center justify-center hover:bg-gray-300 transition gap-2" onClick={()=>document.getElementById('editProject').showModal()}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.4999 5.00007L14.9999 7.50007M10.8333 16.6667H17.4999M4.16659 13.3334L3.33325 16.6667L6.66659 15.8334L16.3216 6.17841C16.634 5.86586 16.8096 5.44201 16.8096 5.00007C16.8096 4.55813 16.634 4.13429 16.3216 3.82174L16.1783 3.67841C15.8657 3.36596 15.4419 3.19043 14.9999 3.19043C14.558 3.19043 14.1341 3.36596 13.8216 3.67841L4.16659 13.3334Z" stroke="#3D7EDF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Edit Project
              </button>
           </div>
        
         <dialog id="editProject" className="modal">
        <div className='absolute bg-white w-[600px] h-[619px] shadow-around left-[29%] rounded-radius'>
            <h1 className='text-primary font-bold text-sub_header_regular mt-10 pl-[49px]'>Edit Your Project</h1>
            <div className='mt-8 pl-[49px] '>
                <div className='mb-7'>
                     <h1 className='font-bold pb-3 text-label_color'>Title <span className='text-red-500'>*</span></h1>
                     <input type="text" placeholder="ABA Bank" className="text-paragraph16_regular pl-[28px] focus:outline-borderInput border border-blue-200 w-[500px] h-[54px] rounded-radius" />
                </div>
                <div className='pb-1 relative'>
                        <div className='text-paragraph16_regular font-bold pb-3 text-label_color'>Problem</div>
                        <input type="search" placeholder="Monika" className="pl-[49px] focus:outline-borderInput border border-blue-200  w-[500px] h-[54px] rounded-radius text-paragraph16_regular" />
                        <img className='bottom-10 relative pl-[16px]' src="./assets/images/Search.svg" alt="Search" />
                    <details className="dropdown">
                        <summary className="m-1 btn hover:bg-white bg-white shadow-none border-none transform-none no-animation "><img className='bottom-[80px] relative ml-[440px] cursor-pointer' src="./assets/images/Expand_down_light.svg" alt="Expand_down" /></summary>
                            <ul className="p-2 shadow menu dropdown-content z-[1] bg-base-100 rounded-box w-[500px] bottom-[-130px] h-[205px]">
                               <div  className='bg-white border w-[450px] left-[20px] relative rounded-radius border-secondary top-[5px] hover:bg-white '>
                                  <li >
                                      <div className='flex'>
                                      <div className="inline-flex items-centerk">
                                              <label
                                                className="relative flex cursor-pointer items-center hover:bg-none p-3"
                                                for="checkbox-8"
                                                data-ripple-dark="true"
                                              >
                                                <input
                                                  type="checkbox"
                                                  className="relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-500 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-blue-500 checked:bg-blue-500 checked:before:bg-blue-500 "
                                                  id="checkbox-8"
                                                  checked={isChecked}
                                                  onChange={handleCheckboxChange}
                                                />
                                                <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0  peer-checked:opacity-100">
                                                  <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-3.5 w-3.5"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    stroke="currentColor"
                                                    strokeWidth="1"
                                                  >
                                                    <path
                                                      fillRule="evenodd"
                                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                      clipRule="evenodd"
                                                    ></path>
                                                  </svg>
                                                </div>
                                              </label>
                                            </div>


                                            
                                            <div className="avatar">
                                                <div className="w-10 rounded-full">
                                                  <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                                                </div>
                                              </div>
                                              <div>Monika</div>
                                        </div>
                                      </li>
                                      <li>
                                        <div className='flex'>

                                        <div className="inline-flex items-centerk">
                                              <label
                                                className="relative flex cursor-pointer items-center hover:bg-none p-3"
                                                for="checkbox-8"
                                                data-ripple-dark="true"
                                              >
                                                <input
                                                  type="checkbox"
                                                  className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-500 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-blue-500 checked:bg-blue-500 checked:before:bg-blue-500 "
                                                  id="checkbox-8"
                                                 
                                                />
                                                <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0  peer-checked:opacity-100">
                                                  <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-3.5 w-3.5"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    stroke="currentColor"
                                                    strokeWidth="1"
                                                  >
                                                    <path
                                                      fillRule="evenodd"
                                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                      clipRule="evenodd"
                                                    ></path>
                                                  </svg>
                                                </div>
                                              </label>
                                            </div>

                                           
                                            <div className="avatar">
                                                <div className="w-10 rounded-full">
                                                  <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                                                </div>
                                              </div>
                                              <div>Monika</div>
                                        </div>
                                      </li>
                                      <li>
                                        <div className='flex'>
                                        <div className="inline-flex items-centerk">
                                              <label
                                                className="relative flex cursor-pointer items-center hover:bg-none p-3"
                                                for="checkbox-8"
                                                data-ripple-dark="true"
                                              >
                                                <input
                                                  type="checkbox"
                                                  className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-500 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-blue-500 checked:bg-blue-500 checked:before:bg-blue-500 "
                                                  id="checkbox-8"
                                              
                                                />
                                                <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0  peer-checked:opacity-100">
                                                  <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-3.5 w-3.5"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    stroke="currentColor"
                                                    strokeWidth="1"
                                                  >
                                                    <path
                                                      fillRule="evenodd"
                                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                      clipRule="evenodd"
                                                    ></path>
                                                  </svg>
                                                </div>
                                              </label>
                                            </div>

                                            <div className="avatar">
                                                <div className="w-10 rounded-full">
                                                  <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                                                </div>
                                              </div>
                                              <div>Monika</div>
                                        </div>
                                      </li>
                                </div>
                            </ul>   
                    </details>               
                </div>
                <div className='bottom-14 relative'>    
                     <h1 className='font-bold pb-3 text-label_color'>Description</h1>          
                     <textarea id="message" rows="4" className=" text-justify px-4 resize-none block h-[150px] p-2 w-[500px] text-paragraph16_regular pb-5  rounded-lg border focus:ring-blue-500 border-blue-200 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 focus:outline-borderInput focus:outline-[1px]" placeholder="Welcome to ABA Bank, Cambodia's premier private financial institution. Established in 1996 as the Advanced Bank of Asia Limited, we have become Cambodia's largest commercial bank by assets, deposits, loans, and profitability, according to the Annual Supervision Report 2021 and 2022 of the National Bank of Cambodia.  "></textarea>
                </div>
                
                 <div>
                  <form className="gap-3 mr-12 flex justify-end relative bottom-5" action="" method="dialog">
                          <button className="  py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800" >
                            Cancel
                          </button>
                          <button className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-blue-500">
                          Save Change
                          </button>
                  </form>
                </div>
            </div>
        </div>
      </dialog> 
    </main>
  )
}