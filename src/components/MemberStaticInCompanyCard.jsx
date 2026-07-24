// 'use client'
// import { handleMemberAction } from "@/action/Company";
// import { getAllMembersInCompany } from "@/service/CompanyService";
// import { useEffect, useState } from "react";

// const MemberStaticInCompanyCard =  ({companyId}) => {
//   const [members,setMembers] = useState([]);
//   console.log("id for member:",companyId);
// useEffect(() => {
  
//   const handleMember = async () =>{
//     const data = await handleMemberAction(companyId);
//     setMembers(data);
   
//   }
//   handleMember();
// },[companyId])
//   // const members = await getAllMembersInCompany(companyId);
//   console.log(members," company members")
  

//   return (
//         <div className='h-9 '>
//         <div className="left-6 mt-4 relative flex">
//           <div className="w-[20px] relative flex ">
//             {members?.payload?.map((member)=>(
//                 <img src={`${mediaUrl(member?.avatar)}`} 
//                 className='rounded-full ' alt="" />

//             ))}
//           </div>
//           {/* <div className="w-[20px] h-[20px] relative">
//             <img
//               className="rounded-full absolute right-2"
//               src="./assets/images/4.jpg"
//               alt=""
//             />
//           </div>
//           <div className="w-[20px] h-[20px] relative">
//             <img
//               className="rounded-full absolute right-4"
//               src="./assets/images/3.jpg"
//               alt=""
//             />
//           </div> */} 
//           {members.length > 2 && (

//           <div className="relative left-5">
//             <h1 className="text-paragraph_small_regular w-[21px] text-gray_slate absolute pl-1 h-5 bg-white rounded-radius shadow-md">
//               {`${members.length -2}+`}
//             </h1>
//           </div>
//           )}
//         </div>
//       </div>
//   )
// }

// export default MemberStaticInCompanyCard

'use client'

import { mediaUrl } from "@/utils/mediaUrl";
import { handleMemberAction } from "@/action/Company";
import { useEffect, useState } from "react";

const MemberStaticInCompanyCard = ({ companyId }) => {
  const [members, setMembers] = useState([]);
  console.log("id for member:", companyId);

  useEffect(() => {
    const handleMember = async () => {
      const data = await handleMemberAction(companyId);
      setMembers(data?.payload || []);
    }
    handleMember();
  }, [companyId]);

  console.log(members, " company members");

  return (
    <div className='h-9'>
      <div className="mt-4 left-5 relative flex">
        {members.slice(0,2).map((member, index) => (
          <div key={index} className={`w-[20px] h-[20px] relative ${index > 0 ? `right-${index * 3} -z-${index*5}` : ''}`}>
            <img
              className="rounded-full w-[20px] h-[20px]"
              src={
                member?.avatar == null
                  ? member?.gender === "male"
                    ? "/assets/images/default_profile_male.svg"
                    : member?.gender === "female"
                      ? "/assets/images/default_profile_female.svg"
                      : "/assets/images/member.svg"
                  : mediaUrl(member.avatar)
              }
              alt=""
            />
          </div>
        ))}
        {members.length > 2 && (
          <div className="relative right-4">
            <h1 className="text-paragraph_small_regular w-[21px] text-gray_slate absolute pl-1 h-5 bg-white rounded-radius shadow-md">
              {`+${members.length - 2}`}
            </h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default MemberStaticInCompanyCard;
