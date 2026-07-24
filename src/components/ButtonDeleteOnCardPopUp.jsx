import { updateCompanyCard } from '@/service/CompanyService'
import React from 'react'

const ButtonDeleteOnCardPopUp = ({companyId}) => {
  console.log("Id  company:",companyId);
  return (
        <div>
        <form
          className="flex mt-6 md:mt-6 gap-7"
          action=""
          method="dialog"
        >
          <button className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray_slate">
            Cancel
          </button>
          <button onClick={() => document.getElementById(companyId)} 
           className=" py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-red-600">
            Delete
          </button>
        </form>
      </div>
  )
}

export default ButtonDeleteOnCardPopUp