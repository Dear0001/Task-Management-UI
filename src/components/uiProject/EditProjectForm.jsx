import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Image from 'next/image';
import { updateProjectByIdAction, daleteProjectAction } from '@/action/myProjectAction';
import { getProjectCardByIdService } from '@/service/project.service';
import { isCompanyAdminRole } from "@/utils/roleUtils";

const EditProjectDialog = ({ projectId, members, companyId }) => {
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMembers, setFilteredMembers] = useState([]);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [updateProject, setUpdateProject] = useState('');
  useEffect(() => {
    const filtered = members?.filter(
      (member) =>
        (member.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.lastName.toLowerCase().includes(searchQuery.toLowerCase())) &&
        !isCompanyAdminRole(member.roleName)
    );
    setFilteredMembers(filtered);
  }, [searchQuery, members]);

  const handleCheckboxChange = (memberId, memberName) => {
    if (selectedMemberId === memberId) {
      setSelectedMemberId(null);
      setSearchQuery('');
    } else {
      setSelectedMemberId(memberId);
      setSearchQuery(memberName);
    }
  };

  const handleSearchChange = (event) => {
    const { value } = event.target;
    setSearchQuery(value);
  };

  const handleSearchInputFocus = () => {
    setSearchQuery('');
  };

  const onSubmit = async (data) => {
    const projectData = {
      projectName: data.projectName,
      description: data.description,
      companyId,
      projectMangerId: selectedMemberId,
    };

    try {
      const response = await updateProjectByIdAction(projectData);
      console.log("Project created successfully:", response);
      setValue('projectName', '');
      setValue('description', '');
      setSelectedMemberId(null);
      setSearchQuery('');
      document.getElementById(`editProject${projectId}`).close();
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  const handleEditCardProject = async () => {
    const data = await getProjectCardByIdService(projectId);
    setUpdateProject(data?.payload);
    setValue('projectName', data?.payload?.projectName);
    setValue('description', data?.payload?.description);
    setSelectedMemberId(data?.payload?.projectManagerId);

    const projectManager = members.find(member => member.userId === data?.payload?.projectManagerId);
    if (projectManager) {
      setSearchQuery(`${projectManager.firstName} ${projectManager.lastName}`);
    }
  
    document.getElementById(`editProject${projectId}`).showModal();
  };

  return (
    <dialog id={`editProject${projectId}`} className="modal">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='absolute bg-white w-[600px] h-[619px] bottom-40 shadow-around left-[35%] rounded-radius'>
          <h1 className='text-primary font-bold text-sub_header_regular mt-10 pl-[49px]'>Edit Your Project</h1>
          <div className='mt-8 pl-[49px] '>
            <div className='mb-7'>
              <h1 className='font-bold pb-3 text-label_color'>Title <span className='text-red-500'>*</span></h1>
              <input
                type="text"
                id="projectName"
                name="projectName"
                {...register('projectName', { required: "Project Name is required" })}
                className="text-paragraph16_regular text-label_color pl-[28px] border border-blue-200 w-[500px] h-[54px] rounded-radius"
              />
              {errors.projectName && <p className="text-red-600 text-sm">{errors.projectName.message}</p>}
            </div>
            <div className="relative">
              <div className="text-paragraph16_regular pb-5 font-bold text-label_color">Project manager</div>
              <input
                type="text"
                placeholder="Search project manager"
                className="pl-[49px] border border-primary text-label_color border-opacity-30 w-[500px] h-[54px] rounded-radius text-paragraph16_regular"
                onChange={handleSearchChange}
                onFocus={handleSearchInputFocus}
                value={searchQuery}
              />
              <img className="bottom-10 relative pl-[16px]" src="/assets/images/Search.svg" alt="Search Icon" />
              <details className="dropdown" open={searchQuery.trim().length > 0}>
                <summary className="m-1 btn hover:bg-white no-animation bg-white shadow-none border-none transform-none">
                  <img
                    className="bottom-[80px] relative hidden pl-[400px] cursor-pointer"
                    src="/assets/images/Expand_down_light.svg"
                    alt="Expand down"
                  />
                </summary>
                {searchQuery.trim().length > 0 && (
                  <ul className=' top-[-20px] absolute'>
                    {filteredMembers?.length > 0 ? (
                      filteredMembers.map((member) => (
                        <MemberListItem
                          key={member?.userId}
                          member={member}
                          selectedMemberId={selectedMemberId}
                          handleCheckboxChange={handleCheckboxChange}
                        />
                      ))
                    ) : (
                      <li className={"hidden"}></li>
                    )}
                  </ul>
                )}
              </details>
            </div>
            <div className='bottom-[60px] relative'>
              <h1 className='font-bold pb-3 text-label_color'>Description</h1>
              <textarea
                id="description"
                name="description"
                {...register('description', { required: "Description is required" })}
                rows="4"
                className="text-justify px-2 resize-none block h-[150px] p-2 w-[500px] text-paragraph16_regular pb-5 text-label_color rounded-lg border border-blue-200 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 focus:outline-[1px] pt-4 pl-8"
                placeholder="Description"
              />
              {errors.description && <p className="text-red-600 text-sm">{errors.description.message}</p>}
            </div>

            <div className="gap-3 mr-12 flex justify-end relative bottom-8">
              <button
                className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium border border-blue-300 bg-white text-gray-800"
                onClick={() => document.getElementById(`editProject${projectId}`).close()}
              >
                Cancel
              </button>
              <button
                className="py-3 px-6 rounded-lg text-paragraph14_medium font-medium text-white bg-blue-500"
                type='submit'
              >
                Save Change
              </button>
            </div>
          </div>
        </div>
      </form>
    </dialog>
  );
};