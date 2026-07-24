'use client'
import React,{useState} from 'react'

const CoverImageCompany = () => {
const [coverImage, setCoverImage] = useState(null);

const handleImageChange = (e) => {
        const file = e.target.files[0];
        setCoverImage(URL.createObjectURL(file));
      };
  return (
    <main>
          <div className='pb-[15px]'>        
            <div className="flex items-center justify-center w-[579px] h-[208px] pt-1 pl-7">
              <label htmlFor="cover-image" className="flex flex-col items-center justify-center w-[520px] h-[208px] border-1 border-gray-300 border rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                {coverImage ? (
                  <img src={coverImage} alt="Cover" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <React.Fragment>
                    <svg className="w-6 h-6 mr-1 text-current-50" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">Drag your files here or click in this area</p>
                  </React.Fragment>
                )}
                <input id="cover-image" type="file" className="hidden" onChange={handleImageChange} />
              </label>
            </div> 
          </div>
    </main>
  )
}

export default CoverImageCompany
