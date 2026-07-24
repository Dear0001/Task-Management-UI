'use client'
import React,{useState} from 'react'

const ProfileCreateCompany = () => {
const [profileImage, setProfileImage] = useState('/assets/images/member.svg'); // Initial profile image

const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        setProfileImage(URL.createObjectURL(file));
};
  return (
    <main>
         <div className='absolute cursor-pointer left-[80px] top-[250px]'>                       
                <label htmlFor="profile-image" className="max-w[91px] rounded-full ">
                <img className='left-[0px] relative w-[91px] h-[92px] rounded-full border-white border-2' src={profileImage} alt="profile" />
                        <input id="profile-image" type="file" className="hidden" onChange={handleProfileImageChange} />
                </label>
         </div>
    </main>
  )
}

export default ProfileCreateCompany
