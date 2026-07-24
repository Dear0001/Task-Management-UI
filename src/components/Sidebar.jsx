'use client'

import { useState, useEffect } from 'react';
import { IoMdMenu } from "react-icons/io";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MyCompanyComponent from './MyCompanyComponent';
import Image from 'next/image';
import FetchMyCompany from '@/action/myCompanyAction';
import CreateMyCompany from './CreateMyCompany';
import { SideBarNavigation } from '@/lib/navigations';




const Sidebar = () => {

  // const data = useSWR('http://35.240.247.119:8080/api/v1/dashboard/getAllOwnCompanies?offset=1&limit=5',fetcher)
  // console.log("Data company",data)

  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [allMyCompanyData, setAllMyCompanyData] = useState()

  // useEffect(()=>{
  //   const myOwnCompany = async () => {
  //     const data = await getAllMyCompany()
  //     setAllMyCompanyData(data?.payload)
  //     console.log(" data in effect ", data)
  //   }
  //   myOwnCompany
  // },[])

  const handleGetMyCompany = async () => {
    const res = await FetchMyCompany();
    setAllMyCompanyData(res)
  }



  // console.log("all my com in  compo", allMyCompanyData)

  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleDropdown = (id) => {
    if (openDropdown === id) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(id);
    }
  };

  useEffect(() => {
    // Find the parent index of the current path
    let parentIndex = null;
    SideBarNavigation.forEach((item, index) => {
      if (item.childrens) {
        item.childrens.forEach(child => {
          if (child.path === pathname) {
            parentIndex = index;
          }
        });
      }
    });

    // Close the dropdown if the current path does not belong to any dropdown
    if (parentIndex === null || parentIndex !== openDropdown) {
      setOpenDropdown(null);
    }
  }, [pathname]);

  return (
    <>
      {/* Large screens */}
      <div className="hidden h-screen bg-white shadow-md text-primary lg:flex lg:flex-col lg:w-64 w-[291px] text-paragraph16_regular">
        <div className='flex items-center justify-center w-full h-20 p-4'>
          <Link href={"/newfeed"}>
            <Image src={`/assets/logo/blueLogo.svg`} width={144} height={144} alt="Logo" className='h-auto w-36' />
          </Link>
        </div>
        <div className="flex flex-col p-4" >
          {SideBarNavigation.map((item, index) => (
            item.path ? (
              <Link href={item.path} key={index} className={`flex items-center px-2 py-[10px] mt-1 hover:bg-gray-200 rounded ${pathname === item.path ? 'bg-primary text-white hover:bg-primary hover:text-white' : ''}`}>
                <span className='flex items-center justify-center'>{item.icon}</span>
                <span className="ml-4">{item.title}</span>
              </Link>
            ) : (
              <div key={index} onClick={() =>
                handleGetMyCompany()}
              >
                <div className={`flex items-center px-2 py-[10px] mt-1 rounded cursor-pointer hover:bg-gray-200 transition-all`} onClick={() => toggleDropdown(index)}>
                  <span className='flex items-center justify-center'>{item.icon}</span>
                  <div className='flex items-center w-11/12'>
                    <span className='ml-4'>{item.title}</span>
                  </div>
                  <div className='flex justify-end w-1/12'>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform duration-300 ${openDropdown === index ? 'rotate-180' : ''}`} width="1em" height="1em" viewBox="0 0 16 16"><path fill="currentColor" d="m4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427" /></svg>
                  </div>
                </div>
                
                <div className={`overflow-hidden transition-all duration-300 ${openDropdown === index ? 'max-h-screen' : 'max-h-0'}`}>
                  {openDropdown === index && (
                    <div className="p-2 bg-gray-100">
                      {/* <div className='mx-10'>
                        {index === 0 &&(
                          <CreateMyCompany />
                        )}
                      </div>
                      */}
                      {item.component ? (
                        <>
                          <div className='flex justify-center '>
                            <CreateMyCompany />
                          </div>
                          {allMyCompanyData?.payload?.length > 0 ? (
                            allMyCompanyData.payload.map((item, index) => (
                              <Link href={`/company/company-detail/${item?.companyId}`} key={index}>
                                <MyCompanyComponent item={item} />
                              </Link>
                            ))
                          ) : (
                            <div className='flex items-center justify-center mt-4'>
                            <svg className='w-6 h-6 mr-2 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
                              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 8v4m0 4h.01M21 12.01a9 9 0 11-18 0 9 9 0 0118 0z'></path>
                            </svg>
                            <p className='text-sm text-gray-600'>No companies to show</p>
                          </div>
                          
                          )}
                        </>
                      ) : (
                        item.childrens.map((child, childIndex) => (
                          <Link href={child.path} key={childIndex} className={`flex items-center p-2 pl-8 hover:bg-gray-200 rounded ${pathname === child.path ? 'bg-primary text-white hover:bg-primary hover:text-white' : ''}`}>
                            {child.icon}
                            <span className="ml-4">{child.title}</span>
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </div>


              </div>
            )
          ))}
        </div>
      </div>

      {/* Small screens */}
      <div className={`lg:hidden  inset-y-0 left-0 z-40 transform bg-white text-primary transition-all duration-300 ${isExpanded ? 'w-60' : 'w-20'}`}>
        <div className={`flex items-center justify-between p-4 h-16`}>
          <Image src={`/assets/logo/logo.svg`} width={64} height={64} alt="Logo" className={`h-auto w-16 transition-all duration-300 ${isExpanded ? 'hidden' : 'block'}`} />
          <Image src={`/assets/logo/blueLogo.svg`} width={128} height={128} alt="Logo" className={`h-auto w-32 ${isExpanded ? 'block' : 'hidden'}`} />
          <button onClick={toggleSidebar} className={`p-2 text-2xl transition-all duration-300 ${isExpanded ? 'block' : 'hidden'}`}>
            <IoMdMenu className='text-blue-500' onClick={toggleSidebar} />
          </button>
        </div>
        <div className='h-full'>
          <div className={`flex justify-center ${isExpanded ? 'hidden' : 'block'}`}>
            <button onClick={toggleSidebar} className={`p-2 text-2xl transition-all duration-300 ${isExpanded ? 'hidden' : 'block'}`}>
              <IoMdMenu className='text-blue-500' onClick={toggleSidebar} />
            </button>
          </div>
          <div className="flex flex-col p-4 mt-4">
            {SideBarNavigation.map((item, index) => (
              item.path ? (
                <Link href={item.path} key={index} className={`flex my-2 ${isExpanded ? 'items-center' : 'justify-center'} p-2 hover:bg-gray-200 rounded ${pathname === item.path ? 'bg-primary text-white hover:bg-primary hover:text-white' : ''}`}>
                  <span className='text-xl'>{item.icon}</span>
                  <span className={`transition-all duration-300 ${isExpanded ? 'block px-2' : 'hidden'}`}>{item.title}</span>
                </Link>
              ) : (
                <div key={index} className={`${openDropdown === index ? 'relative' : ''}`}>
                  <div className={`flex items-center p-2 rounded cursor-pointer hover:bg-gray-200 transition-all ${isExpanded ? 'flex justify-between' : 'justify-center relative'}`} onClick={() => toggleDropdown(index)}>
                    <div className='flex items-center'>
                      <span className='text-xl'>{item.icon}</span>
                      <span className={`ml-4 ${isExpanded ? 'block' : 'hidden'}`}>{item.title}</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform duration-300 ${openDropdown === index ? 'rotate-180' : ''} ${isExpanded ? 'block' : 'hidden'}`} width="1em" height="1em" viewBox="0 0 16 16"><path fill="currentColor" d="m4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427" /></svg>
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ${openDropdown === index ? 'max-h-screen' : 'max-h-0'}`}>
                    {openDropdown === index && (
                      <div className={`transition-all p-3 bg-gray-100 ${isExpanded ? 'pl-8' : 'flex-col items-center absolute shadow-md ml-16 rounded-md'} ${openDropdown === index ? 'top-0' : ''}`}>
                        {item.component ? (
                          <MyCompanyComponent />
                        ) : (
                          item.childrens.map((child, childIndex) => (
                            <Link href={child.path} key={childIndex} className={`flex  items-center p-2 hover:bg-gray-200 rounded ${pathname === child.path ? 'bg-primary text-white hover:bg-primary hover:text-white' : ''}`}>
                              <span >{child.icon}</span>
                              <span className={`ml-4 ${isExpanded ? 'block' : ''}`}>{child.title}</span>
                            </Link>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
