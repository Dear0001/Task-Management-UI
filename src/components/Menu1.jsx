import React, { useState } from 'react';
import ButtonEditCompany from './ButtonEditCompanyPopUp';
import ButtonDeleteCardComapanyPopUp from './ButtonDeleteCardComapanyPopUp';

function Menu1({companyId}) {
  const [openRemove, setOpenRemove] = useState(true);
  const handleSetOpenRemove = () => {
    document.getElementById("cardAlert").showModal()
    setOpenRemove(!openRemove);
  }
  return (
    <main >
      <div className="dropdown dropdown-bottom dropdown-end">
        <div
          onClick={() => console.log("Id Company:",companyId)}
          tabIndex={0}
          role="button"
          className=" rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition gap-2 m-1"
        >
          <svg
            width="4"
            height="11"
            viewBox="0 0 4 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="2"
              cy="9.5"
              r="1.5"
              transform="rotate(180 2 9.5)"
              fill="#797474"
              fillOpacity="0.75"
            />
            <circle
              cx="2"
              cy="5.5"
              r="1.5"
              transform="rotate(180 2 5.5)"
              fill="#797474"
              fillOpacity="0.75"
            />
            <circle
              cx="2"
              cy="1.5"
              r="1.5"
              transform="rotate(180 2 1.5)"
              fill="#797474"
              fillOpacity="0.75"
            />
          </svg>
        </div>


        <ul
          tabIndex={0}
          className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
        >
          <li>
            <div>

              <label className='text-paragraph14_regular text-primary flex items-center justify-center  transition gap-2' htmlFor='edit_company'>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.4999 5.00007L14.9999 7.50007M10.8333 16.6667H17.4999M4.16659 13.3334L3.33325 16.6667L6.66659 15.8334L16.3216 6.17841C16.634 5.86586 16.8096 5.44201 16.8096 5.00007C16.8096 4.55813 16.634 4.13429 16.3216 3.82174L16.1783 3.67841C15.8657 3.36596 15.4419 3.19043 14.9999 3.19043C14.558 3.19043 14.1341 3.36596 13.8216 3.67841L4.16659 13.3334Z"
                    stroke="#3D7EDF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Edit Company
              </label>
            </div>
          </li>
          <li>
            <div >
              <button 
              onClick={handleSetOpenRemove}
                className="text-paragraph14_regular text-red-600 rounded-md flex items-center justify-cente transition gap-2"

              >
                <svg
                  width="26"
                  height="25"
                  viewBox="0 0 21 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.28906 12.5L9.28906 10"
                    stroke="#ff0000"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12.6289 12.5L12.6289 10"
                    stroke="#ff0000"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M3.44141 5.83331H18.474V5.83331C18.0043 5.83331 17.7694 5.83331 17.5742 5.87258C16.7842 6.03147 16.1667 6.64895 16.0078 7.43895C15.9686 7.63418 15.9686 7.86903 15.9686 8.33874V12.6666C15.9686 14.5523 15.9686 15.4951 15.3828 16.0809C14.797 16.6666 13.8542 16.6666 11.9686 16.6666H9.94683C8.06122 16.6666 7.11841 16.6666 6.53262 16.0809C5.94684 15.4951 5.94684 14.5523 5.94684 12.6666V8.33874C5.94684 7.86903 5.94684 7.63418 5.90757 7.43895C5.74868 6.64895 5.1312 6.03147 4.3412 5.87258C4.14597 5.83331 3.91112 5.83331 3.44141 5.83331V5.83331Z"
                    stroke="#ff0000"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9.34525 2.80883C9.44041 2.72023 9.65011 2.64194 9.94181 2.5861C10.2335 2.53027 10.5909 2.5 10.9586 2.5C11.3263 2.5 11.6837 2.53027 11.9754 2.5861C12.2671 2.64194 12.4768 2.72023 12.572 2.80883"
                    stroke="#ff0000"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Remove
              </button>
            </div>
          </li>
        </ul>
        <div>
            <ButtonEditCompany/>
        </div>
        <div>
            <ButtonDeleteCardComapanyPopUp />
        </div>
      </div>
    </main>
  );
}

export default Menu1;
