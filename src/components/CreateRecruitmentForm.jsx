"use client";
import React, { useEffect, useRef, useState } from "react";
import TextField from "@/components/uiDynamicForm/TextField";
import FileField from "@/components/uiDynamicForm/FileField";
import RadioField from "@/components/uiDynamicForm/RadioField";
import CheckboxField from "@/components/uiDynamicForm/CheckboxField";
import CreateNewPost from "@/components/uiDynamicForm/CreateNewPost";
import DataField from "@/components/uiDynamicForm/DataField";
import {createPostRecruitment} from "@/action/recruitment-postAction";
import {handleUploadImage} from "@/action/Test";
import {getAllProject} from "@/service/project.service";
import {useRouter} from "next/navigation";
import { toast} from "react-toastify";

function CreateRecruitmentForm({getCompany}) {

  const router = useRouter();
  console.log("getComapnaeioeesf",getCompany)

  const [previewSrc, setPreviewSrc] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [fields, setFields] = useState([]);
  const [formStep, setFormStep] = useState(1);
  const [isDropdown, setIsDropdown] = useState(true);
  const [formHeight, setFormHeight] = useState("h-[800px]");
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    description: "",
    title: "",
    fee: "",
    image: "",
    projectId: null,
    postData: [{}]
  });

  const companyId = getCompany?.payload?.companyId;
  useEffect(() => {
    if (!companyId) return;
    getAllProject(companyId).then((res) => setProjects(res?.payload || []));
  }, [companyId]);

  const [UploadImage, setUploadImg] = useState(null);
  const handleImageChange = async (e) => {
    console.log("message image", e)
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("file", file);
    const dataCover = await handleUploadImage(formData);

    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
    setUploadImg(dataCover);
  };

  console.log("upload image", UploadImage)

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange1 = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
    }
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
          { id: `option_${Date.now() + 2}`, value: "" }
        ],
        answer: type === "checkbox" ? [] : null
      };
    } else {  
      newField = {
        type,
        id: `question_${fields.length + 1}`,
        label: label,
        answer: null
      };
    }
    setFields([...fields, newField]);
    setFormHeight("h-[865px]");
    setFormData({
      ...formData,
      postData: [...formData.postData, newField]
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    displayPreview(file);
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

  const handleNext = () => {
    setFormStep(formStep + 1);
  };

  const handleBack = () => {
    setFormStep(formStep - 1);
  };

  const handleAddFieldClick = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    handleAddField(type);
  };

  const toggleSetIsDropdown = (e) => {
    e.preventDefault();
    setIsDropdown(!isDropdown);
  };

  const handleRemoveField = (id) => {
    setFields(fields.filter((field) => field.id !== id));
    setFormData({
      ...formData,
      postData: formData.postData.filter((field) => field.id !== id)
    });
  };

  const handleAddOption = (id) => {
    setFields(
        fields.map((field) => {
          if (field.id === id) {
            return {
              ...field,
              options: [...field.options, { id: `option_${Date.now()}`, value: "" }]
            };
          }
          return field;
        })
    );
  };

  const handleOptionChange = (fieldId, optionId, value) => {
    setFields(
        fields.map((field) => {
          if (field.id === fieldId) {
            return {
              ...field,
              options: field.options.map((option) =>
                  option.id === optionId ? { ...option, value } : option
              )
            };
          }
          return field;
        })
    );
  };

  const handleRemoveOption = (fieldId, optionId) => {
    setFields(
        fields.map((field) => {
          if (field.id === fieldId) {
            if (field.options.length > 1) {
              return {
                ...field,
                options: field.options.filter((option) => option.id !== optionId)
              };
            }
          }
          return field;
        })
    );
  };

  const handleFieldChangeLabel = (fieldId, value) => {
    setFields(
        fields.map((field) => {
          if (field.id === fieldId) {
            return {
              ...field,
              label: value
            };
          }
          return field;
        })
    );
  };

  const handleFieldChangeAnswer = (fieldId, value) => {
    setFields(
        fields.map((field) => {
          if (field.id === fieldId) {
            return {
              ...field,
              answer: value
            };
          }
          return field;
        })
    );
  };

  console.log(fields);

  const handleFormDataChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: field === "fee" ? value.toString() : value,
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const collectedFormData = {
      description: formData.description,
      title: formData.title,
      fee: formData.fee,
      image: UploadImage,
      companyId : getCompany?.payload?.companyId,
      projectId: formData.projectId || null,
      applicationTitle: applicationTitle,
      postData: fields.map((field) => {
        const { type, label, answer, options } = field;
        return type === 'checkbox' || type === 'radio'
            ? { type, label, options: options.map((opt) => opt.value), answer }
            : { type, label, answer };
      }),
    };

    //console.log("Collected Form Data for Submission:", collectedFormData);

      const postRecruited = await createPostRecruitment(collectedFormData);
      console.log("Form submitted successfully!", postRecruited);
      if(postRecruited?.code === 201){
        toast.success("Form submitted successfully!");
        setIsFormOpen(false);
        router.push('/newfeed');
      }  else {
        toast.error("Form submitted failed!");
      }
  };

  const [applicationTitle, setApplicationTitle] = useState("");
  const handleApplicationTypeChange = (e) => {
    setApplicationTitle(e.target.value);
  };

    return (
        <div className={`w-full ${
            isFormOpen
                ? 'transition-all duration-300 z-40 w-screen absolute flex items-center justify-center inset-0 bg-gray-900 bg-opacity-30'
                : ''
        }`}>
          {/* <ToastContainer position={"top-center"}/> */}
          <button
              className="btn bg-primary hover:bg-blue-600 transition py-2 px-5 rounded-lg text-paragraph14_medium font-medium text-white"
              onClick={toggleForm}>Recruitment
          </button>
          {isFormOpen && (
              <form
                  action=''
                  className={`p-4 mx-auto shadow-md h-auto  rounded-radius ${
                      isFormOpen ? "absolute z-10 bg-white" : ""
                  }`}
                  onSubmit={handleFormSubmit}
              >
                {formStep === 1 && (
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
                )}
                {formStep === 2 && (
                    <div
                        className={`px-10 max-w-[865px] min-w-[780px] mx-auto   ${
                            formHeight === "865px" ? "overflow-y-scroll" : ""
                        }`}
                    >
                      <div className="">
                        <h3 className="mt-2 mb-5 text-primary text-header">
                          Create Form
                        </h3>
                        <div className="space-y-6 max-h-[452px] overflow-y-scroll no-scrollbar">
                          <div className="bg-blue-100 space-y-7 py-7 px-7 rounded-radius">
                            <input
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                                type="text"
                                placeholder="Application Title"
                                disabled
                            />
                            <input
                                type="text"
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                                placeholder="Title"
                                value={applicationTitle}
                                onChange={handleApplicationTypeChange}
                            />

                          </div>
                          {fields.map((field) => {
                            switch (field.type) {
                              case "text":
                                return <TextField
                                    key={field.id}
                                    field={field}
                                    handleRemoveField={handleRemoveField}
                                    handleFieldChangeLabel={handleFieldChangeLabel}
                                />;
                              case 'file':
                                return (
                                    <FileField
                                        key={field.id}
                                        field={field}
                                        handleRemoveField={handleRemoveField}
                                        handleFieldChangeLabel={handleFieldChangeLabel}
                                        handleFileChange1={handleFileChange1}
                                        handleFieldChangeAnswer={handleFieldChangeAnswer}
                                        fileInputRef={fileInputRef}
                                        fileName={fileName}
                                    />
                                )

                              case 'date':
                                return (
                                    <DataField
                                        field={field}
                                        handleRemoveField={handleRemoveField}
                                        handleFieldChangeLabel={handleFieldChangeLabel}
                                    />
                                );

                              case 'radio':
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
                              case 'checkbox':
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
                        </div>
                        <button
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
                          fill-rule="evenodd"
                          d="M12 3.25a.75.75 0 0 1 .75.75v7.25H20a.75.75 0 0 1 0 1.5h-7.25V20a.75.75 0 0 1-1.5 0v-7.25H4a.75.75 0 0 1 0-1.5h7.25V4a.75.75 0 0 1 .75-.75"
                          clip-rule="evenodd"
                      />
                    </svg>
                  </span>
                          <span className="pl-2">Add new question</span>
                        </button>
                        <div
                            className={`w-[700px] px-7 py-7 bg-white transition-all rounded-radius duration-300 border border-gray-200 ${
                                isDropdown ? "hidden" : "block absolute"
                            }`}
                        >
                          <div className="grid grid-cols-4 gap-3 text-paragraph14_regular">
                            <button
                                onClick={(e) => handleAddFieldClick(e, "text")}
                                className="flex items-center px-3 py-1 border rounded text-primary border-primary "
                            >
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="2em"
                                  height="2em"
                                  viewBox="0 0 20 20"
                              >
                                <path
                                    fill="currentColor"
                                    d="M10.5 6H13v.5a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-.5-.5h-7a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 1 0V6h2.5v8H9a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1h-.5zM2 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zm3-2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"
                                />
                              </svg>
                              <span className="pl-2">Type Text</span>
                            </button>
                            <button
                                onClick={(e) => handleAddFieldClick(e, "file")}
                                className="flex items-center px-3 py-1 border rounded text-primary border-primary"
                            >
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="2em"
                                  height="2em"
                                  viewBox="0 0 24 24"
                              >
                                <path
                                    fill="currentColor"
                                    d="M18.5 16H7c-2.21 0-4-1.79-4-4s1.79-4 4-4h12.5a2.5 2.5 0 0 1 0 5H9c-.55 0-1-.45-1-1s.45-1 1-1h9.5V9.5H9a2.5 2.5 0 0 0 0 5h10.5c2.21 0 4-1.79 4-4s-1.79-4-4-4H7c-3.04 0-5.5 2.46-5.5 5.5s2.46 5.5 5.5 5.5h11.5z"
                                />
                              </svg>
                              <span className="pl-2">Type File</span>
                            </button>
                            <button
                                onClick={(e) => handleAddFieldClick(e, "date")}
                                className="flex items-center px-3 py-1 border rounded text-primary border-primary"
                            >
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="2em"
                                  height="2em"
                                  viewBox="0 0 24 24"
                              >
                                <g fill="none" stroke="currentColor" stroke-width="2">
                                  <rect width="18" height="15" x="3" y="6" rx="2"/>
                                  <path
                                      stroke-linecap="round"
                                      d="M4 11h16M9 16h6M8 3v4m8-4v4"
                                  />

                                </g>
                              </svg>
                              <span className="pl-2">Type Date</span>
                            </button>
                            <button
                                onClick={(e) => handleAddFieldClick(e, "radio")}
                                className="flex items-center px-3 py-1 border rounded text-primary border-primary"
                            >
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="2em"
                                  height="2em"
                                  viewBox="0 0 32 32"
                              >
                                <circle cx="16" cy="16" r="10" fill="currentColor"/>
                                <path
                                    fill="currentColor"
                                    d="M16 30a14 14 0 1 1 14-14a14.016 14.016 0 0 1-14 14m0-26a12 12 0 1 0 12 12A12.014 12.014 0 0 0 16 4"
                                />
                              </svg>
                              <span className="pl-2">Multi Choice</span>
                            </button>
                            <button
                                onClick={(e) => handleAddFieldClick(e, "checkbox")}
                                className="flex items-center w-full px-3 py-1 border rounded text-primary border-primary"
                            >
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="2em"
                                  height="2em"
                                  viewBox="0 0 256 256"
                              >
                                <path
                                    fill="currentColor"
                                    d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M224 48v160a16 16 0 0 1-16 16H48a16 16 0 0 1-16-16V48a16 16 0 0 1 16-16h160a16 16 0 0 1 16 16m-16 160V48H48v160z"
                                />
                              </svg>
                              <span className="pl-2">Check Box</span>
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-end w-full">
                          <div className="flex mb-4">
                            <button
                                type="button"
                                onClick={handleBack}
                                className="px-3 py-1 mx-3 text-black border border-primary rounded-radius"
                            >
                              Back
                            </button>
                            <button
                                type="submit"
                                className="px-5 py-[5px] text-white bg-primary rounded-radius"
                            >
                              Submit
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                )}
              </form>
          )}
        </div>
    );
}

export default CreateRecruitmentForm;
