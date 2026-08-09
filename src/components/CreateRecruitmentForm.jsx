"use client";
import React, { useEffect, useState } from "react";
import TextField from "@/components/uiDynamicForm/TextField";
import FileField from "@/components/uiDynamicForm/FileField";
import RadioField from "@/components/uiDynamicForm/RadioField";
import CheckboxField from "@/components/uiDynamicForm/CheckboxField";
import CreateNewPost from "@/components/uiDynamicForm/CreateNewPost";
import DataField from "@/components/uiDynamicForm/DataField";
import { createPostRecruitment } from "@/action/recruitment-postAction";
import { handleUploadImage } from "@/action/Test";
import { getAllProject } from "@/service/project.service";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

function CreateRecruitmentForm({ getCompany }) {
  const router = useRouter();

  const [previewSrc, setPreviewSrc] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [fields, setFields] = useState([]);
  const [formStep, setFormStep] = useState(1);
  const [isDropdown, setIsDropdown] = useState(true);
  const [coverImage, setCoverImage] = useState(null);
  const [projects, setProjects] = useState([]);
  const [UploadImage, setUploadImg] = useState(null);
  const [applicationTitle, setApplicationTitle] = useState("");

  const [formData, setFormData] = useState({
    description: "",
    title: "",
    fee: "",
    image: "",
    projectId: null,
    postData: [{}],
  });

  const companyId = getCompany?.payload?.companyId;

  useEffect(() => {
    if (!companyId) return;
    getAllProject(companyId).then((res) => setProjects(res?.payload || []));
  }, [companyId]);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("file", file);

    const dataCover = await handleUploadImage(data);
    setCoverImage(URL.createObjectURL(file));
    setUploadImg(dataCover);
  };

  const handleAddField = (type, label = "") => {
    let newField;
    if (type === "radio" || type === "checkbox") {
      newField = {
        type,
        id: `question_${fields.length + 1}`,
        label: label,
        options: [
          { id: `option_${Date.now() + 1}`, value: "" },
          { id: `option_${Date.now() + 2}`, value: "" },
        ],
        answer: type === "checkbox" ? [] : null,
      };
    } else {
      newField = {
        type,
        id: `question_${fields.length + 1}`,
        label: label,
        answer: null,
      };
    }
    setFields((prev) => [...prev, newField]);
    setFormData((prev) => ({
      ...prev,
      postData: [...prev.postData, newField],
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) displayPreview(file);
  };

  const displayPreview = (file) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreviewSrc(reader.result);
    };
  };

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const handleNext = () => setFormStep((prev) => prev + 1);
  const handleBack = () => setFormStep((prev) => prev - 1);

  const handleAddFieldClick = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    handleAddField(type);
    setIsDropdown(true);
  };

  const toggleSetIsDropdown = (e) => {
    e.preventDefault();
    setIsDropdown(!isDropdown);
  };

  const handleRemoveField = (id) => {
    setFields(fields.filter((field) => field.id !== id));
    setFormData((prev) => ({
      ...prev,
      postData: prev.postData.filter((field) => field.id !== id),
    }));
  };

  const handleAddOption = (id) => {
    setFields(
      fields.map((field) => {
        if (field.id === id) {
          return {
            ...field,
            options: [
              ...field.options,
              { id: `option_${Date.now()}`, value: "" },
            ],
          };
        }
        return field;
      }),
    );
  };

  const handleOptionChange = (fieldId, optionId, value) => {
    setFields(
      fields.map((field) => {
        if (field.id === fieldId) {
          return {
            ...field,
            options: field.options.map((option) =>
              option.id === optionId ? { ...option, value } : option,
            ),
          };
        }
        return field;
      }),
    );
  };

  const handleRemoveOption = (fieldId, optionId) => {
    setFields(
      fields.map((field) => {
        if (field.id === fieldId && field.options.length > 1) {
          return {
            ...field,
            options: field.options.filter((option) => option.id !== optionId),
          };
        }
        return field;
      }),
    );
  };

  const handleFieldChangeLabel = (fieldId, value) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, label: value } : field,
      ),
    );
  };

  const handleFieldChangeAnswer = (fieldId, value) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, answer: value } : field,
      ),
    );
  };

  const handleFormDataChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: field === "fee" ? value.toString() : value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const collectedFormData = {
      description: formData.description,
      title: formData.title,
      fee: formData.fee,
      image: UploadImage,
      companyId: getCompany?.payload?.companyId,
      projectId: formData.projectId || null,
      applicationTitle: applicationTitle,
      postData: fields.map((field) => {
        const { type, label, answer, options } = field;
        return type === "checkbox" || type === "radio"
          ? { type, label, options: options.map((opt) => opt.value), answer }
          : { type, label, answer };
      }),
    };

    const postRecruited = await createPostRecruitment(collectedFormData);
    if (postRecruited?.code === 201) {
      toast.success("Form submitted successfully!");
      setIsFormOpen(false);
      router.push("/newfeed");
    } else {
      toast.error("Form submission failed!");
    }
  };

  return (
    <>
      <button
        className="btn bg-primary hover:bg-blue-600 transition py-2 px-5 rounded-lg text-paragraph14_medium font-medium text-white"
        onClick={toggleForm}
      >
        Recruitment
      </button>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4">
          <form
            onSubmit={handleFormSubmit}
            className="w-full max-w-[600px] max-h-[90vh] flex flex-col bg-white rounded-radius shadow-xl overflow-hidden p-6 relative"
          >
            {formStep === 1 && (
              <div className="overflow-y-auto no-scrollbar flex-1 pr-2">
                <CreateNewPost
                  getCompany={getCompany}
                  coverImage={coverImage}
                  handleImageChange={handleImageChange}
                  handleNext={handleNext}
                  toggleForm={toggleForm}
                  formData={formData}
                  handleInputChange={handleFormDataChange}
                  projects={projects}
                />
              </div>
            )}

            {formStep === 2 && (
              <div className="flex flex-col h-full max-h-[85vh] relative">
                {/* Header section (Sticky/Fixed inside card) */}
                <div className="shrink-0 mb-4">
                  <h3 className="text-primary text-header">Create Form</h3>
                </div>

                {/* Body section (Scrollable region for long forms) */}
                <div className="flex-1 overflow-y-auto no-scrollbar pr-2 space-y-6">
                  <div className="bg-blue-100 space-y-4 p-5 rounded-radius">
                    <input
                      className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none rounded-radius bg-gray-100"
                      type="text"
                      placeholder="Application Title"
                      disabled
                    />
                    <input
                      type="text"
                      className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none rounded-radius bg-white"
                      placeholder="Title"
                      value={applicationTitle}
                      onChange={(e) => setApplicationTitle(e.target.value)}
                    />
                  </div>

                  {fields.map((field) => {
                    switch (field.type) {
                      case "text":
                        return (
                          <TextField
                            key={field.id}
                            field={field}
                            handleRemoveField={handleRemoveField}
                            handleFieldChangeLabel={handleFieldChangeLabel}
                          />
                        );
                      case "file":
                        return (
                          <FileField
                            key={field.id}
                            field={field}
                            handleRemoveField={handleRemoveField}
                            handleFieldChangeLabel={handleFieldChangeLabel}
                            handleFieldChangeAnswer={handleFieldChangeAnswer}
                          />
                        );
                      case "date":
                        return (
                          <DataField
                            key={field.id}
                            field={field}
                            handleRemoveField={handleRemoveField}
                            handleFieldChangeLabel={handleFieldChangeLabel}
                          />
                        );
                      case "radio":
                        return (
                          <RadioField
                            key={field.id}
                            field={field}
                            handleRemoveField={handleRemoveField}
                            handleFieldChangeLabel={handleFieldChangeLabel}
                            handleAddOption={handleAddOption}
                            handleOptionChange={handleOptionChange}
                            handleRemoveOption={handleRemoveOption}
                          />
                        );
                      case "checkbox":
                        return (
                          <CheckboxField
                            key={field.id}
                            field={field}
                            handleRemoveField={handleRemoveField}
                            handleFieldChangeLabel={handleFieldChangeLabel}
                            handleAddOption={handleAddOption}
                            handleOptionChange={handleOptionChange}
                            handleRemoveOption={handleRemoveOption}
                          />
                        );
                      default:
                        return null;
                    }
                  })}

                  <div className="relative">
                    <button
                      type="button"
                      onClick={toggleSetIsDropdown}
                      className="flex items-center my-3 text-primary"
                    >
                      <span className="p-2 bg-gray-200 rounded-radius">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="1em"
                          height="1em"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="currentColor"
                            fillRule="evenodd"
                            d="M12 3.25a.75.75 0 0 1 .75.75v7.25H20a.75.75 0 0 1 0 1.5h-7.25V20a.75.75 0 0 1-1.5 0v-7.25H4a.75.75 0 0 1 0-1.5h7.25V4a.75.75 0 0 1 .75-.75"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="pl-2 font-medium">Add new question</span>
                    </button>

                    {!isDropdown && (
                      <div className="absolute left-0 bottom-12 z-20 w-full max-w-lg p-4 bg-white rounded-radius border border-gray-200 shadow-lg">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-paragraph14_regular">
                          <button
                            type="button"
                            onClick={(e) => handleAddFieldClick(e, "text")}
                            className="flex items-center justify-center p-2 border rounded text-primary border-primary hover:bg-blue-50"
                          >
                            <span className="text-sm">Type Text</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleAddFieldClick(e, "file")}
                            className="flex items-center justify-center p-2 border rounded text-primary border-primary hover:bg-blue-50"
                          >
                            <span className="text-sm">Type File</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleAddFieldClick(e, "date")}
                            className="flex items-center justify-center p-2 border rounded text-primary border-primary hover:bg-blue-50"
                          >
                            <span className="text-sm">Type Date</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleAddFieldClick(e, "radio")}
                            className="flex items-center justify-center p-2 border rounded text-primary border-primary hover:bg-blue-50"
                          >
                            <span className="text-sm">Multi Choice</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleAddFieldClick(e, "checkbox")}
                            className="flex items-center justify-center p-2 border rounded text-primary border-primary hover:bg-blue-50 col-span-2 sm:col-span-1"
                          >
                            <span className="text-sm">Check Box</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer section (Fixed at bottom of modal) */}
                <div className="shrink-0 flex justify-end w-full pt-4 border-t border-gray-100 mt-2">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-1.5 mr-3 text-black border border-primary rounded-radius hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-1.5 text-white bg-primary rounded-radius hover:bg-blue-600"
                  >
                    Submit
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      )}
    </>
  );
}

export default CreateRecruitmentForm;
