import React from "react";
import ProfileInfo from "@/components/uiDynamicForm/ProfileInfo";
import FormSection from "@/components/uiDynamicForm/FormSection";

const CreateNewPost = ({
  coverImage,
  handleImageChange,
  handleNext,
  toggleForm,
  formData,
  handleInputChange,
  getCompany,
  projects,
}) => {
  return (
    <div className="bg-white shadow-none rounded-radius px-10 w-max[600px]">
      <h1 className="font-bold text-sub_header_regular w-full mt-5 text-primary">
        Create New Post
      </h1>
      <ProfileInfo getCompany={getCompany} />
      <FormSection
        coverImage={coverImage}
        handleImageChange={handleImageChange}
        formData={formData}
        handleInputChange={handleInputChange}
        projects={projects}
      />
      <div className="flex items-center justify-end gap-2 bottom-5 relative">
        <div className="modal-action self-end m-0">
          <button
            type="button"
            onClick={toggleForm}
            className="px-6 py-3 rounded-radius text-paragraph14_medium text-gray_slate bg-white border border-primary border-opacity-30 hover:bg-white"
          >
            Cancel
          </button>
        </div>
        <button
          type="button"
          onClick={handleNext}
          className="bg-primary hover:bg-blue-500 text-white font-bold border-1 hover:cursor-pointer px-6 text-paragraph14_medium py-3 bottom-9 rounded-radius"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CreateNewPost;
