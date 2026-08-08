import Link from 'next/link'
import React from 'react'
import Menu from '@/components/Menu'
function NotFound() {
  return (
   <main className='overflow-hidden h-screen'>
     <div className="w-full h-screen flex justify-center items-center relative overflow-hidden">
      <div className='w-[90vw] max-w-[500px] px-4 text-center z-10'>
        <h1 className='text-[64px] sm:text-[96px] lg:text-[128px] font-bold text-primary '>
          404
        </h1>
        <h1 className='text-header text-black mt-[9px] mb-[33px]'>Opps! Page not found</h1>
        <p className='text-paragraph16_regular text-placeholder_color'>The page you were looking for doesn’t exist. You may have mistypes the address or the page may have moved. </p>
        <div className='flex justify-center mt-10'>
          <div>
            <Link className='bg-red-700 ' href={"/newfeed"}>
              <div className='bg-primary w-[150px] py-[13px] px-[28px] rounded-[50px] text-white text-paragraph14_medium'>
              &#10094;&emsp;Back
              </div>
            </Link>
          </div>
        </div>
      </div>
        {/* <img src="/assets/background/page-notfound.svg" alt="" className='w-full h-full ' /> */}
      <img src="../assets/images/404_img1.png" alt="" className='absolute top-0 left-2 w-[180px]'/>
      <img src="../assets/images/404_img2.png" alt="" className='absolute top-[-40px] left-[580px]'/>
      <img src="../assets/images/404_img3.png" alt="" className='absolute top-20 left-[600px]'/>
      <img src="../assets/images/404_img4.png" alt="" className='absolute top-[-70px] left-[640px]'/>
      <img src="../assets/images/404_img5.png" alt="" className='absolute top-[-120px] left-[710px]'/>
      <img src="../assets/images/404_img6.png" alt="" className='absolute top-[-170px] right-[-170px] '/>
      {/*  */}
      <img src="../assets/images/404_img7.png" alt="" className='absolute bottom-[45%] -rotate-90 left-0'/>
      <img src="../assets/images/404_img8.png" alt="" className='absolute bottom-[30%] left-[-120px]'/>
      <img src="../assets/images/404_img4.png" alt="" className='absolute bottom-[-100px] -rotate-90 left-[670px]'/>
      <img src="../assets/images/404_img6.png" alt="" className='absolute bottom-[-170px] left-[-180px] '/>
      <img src="../assets/images/404_img2.png" alt="" className='absolute bottom-32 rotate-45 h-[100px] left-[380px]'/>
      <img src="../assets/images/404_img9.png" alt="" className='absolute bottom-[-50px]  left-[500px] -z-40'/>
      <img src="../assets/images/404_img10.png" alt="" className='absolute bottom-[-50px]  left-[50%]'/>
      <img src="../assets/images/404_img1.png" alt="" className='absolute bottom-0 rotate-90 right-[-40px] w-[250px]'/>
    </div>
    <Menu/>
   </main>
  )
}

export default NotFound