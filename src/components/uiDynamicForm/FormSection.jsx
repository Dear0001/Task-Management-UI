import React from 'react';
import ImagesSection from "@/components/uiDynamicForm/ImagesSection";

const FormSection = ({ coverImage, handleImageChange, formData, handleInputChange, projects }) => {
    return (
        <div className='modal-action'>
            <form method="dialog">
                <div className='top-5 relative'>
                    <div className='pb-3'>
                        <h1 className='text-paragraph16_regular font-bold pb-2 text-label_color'>Title</h1>
                        <input
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            type="text" placeholder="title" className="text-paragraph16_regular pl-[15px]cd  border-primary border-opacity-30 border  w-[470px] h-[54px] rounded-radius" />
                    </div>
                    {projects?.length > 0 && (
                        <div className='pb-3'>
                            <h1 className='text-paragraph16_regular font-bold pb-2 text-label_color'>Project (optional)</h1>
                            <select
                                value={formData.projectId ?? ''}
                                onChange={(e) => handleInputChange('projectId', e.target.value ? Number(e.target.value) : null)}
                                className="text-paragraph16_regular pl-[15px] border-primary border-opacity-30 border w-[470px] h-[54px] rounded-radius"
                            >
                                <option value="">Company-wide (all projects)</option>
                                {projects.map((project) => (
                                    <option key={project.projectId} value={project.projectId}>
                                        {project.projectName}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div className='pb-3'>
                        <div className='text-paragraph16_regular font-bold pb-2 text-label_color'>Salary</div>
                        <input
                            value={formData.fee}
                            onChange={(e) => handleInputChange("fee", e.target.value)}
                            type="text" placeholder="$900/month" className="pl-[15px] border border-primary border-opacity-30 w-[470px] h-[54px] rounded-radius text-paragraph16_regular" />
                    </div>
                    <ImagesSection coverImage={coverImage} handleImageChange={handleImageChange}  />
                    <div className='bottom-12 relative'>
                        <h1 className='text-paragraph16_regular pt-14 font-bold pb-3 text-label_color'>Description</h1>
                        <textarea
                            value={formData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            id="message" rows="4" className="resize-none pl-[15px] block h-[149px] p-2.5 w-[470px] text-paragraph16_regular pb-5 border-opacity-30 border-primary rounded-lg border dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Write description about project"></textarea>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default FormSection;
