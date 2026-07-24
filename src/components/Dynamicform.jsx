import React, { useRef, useState } from 'react'

const Dynamicform = () => {
    const [previewSrc, setPreviewSrc] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [fields, setFields] = useState([]);
  const [formStep, setFormStep] = useState(1);
  const [isDropdown, setIsDropdown] = useState(true);
  const [formHeight, setFormHeight] = useState("h-[800px]");
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [coverImage, setCoverImage] = useState(null);

  const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
          setCoverImage(URL.createObjectURL(file));
      }
  };
  const handleButtonClick = (e) => {
    fileInputRef.current.click();
  };

  const handleFileChange1 = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleAddField = (type) => {
    let newField;
    if (type === "radio" || type === "checkbox") {
      newField = {
        type,
        id: Date.now(),
        options: [
          { id: Date.now() + 1, value: "" },
          { id: Date.now() + 2, value: "" },
        ],
      };
    } else {
      newField = { type, id: Date.now(), options: null };
    }
    setFields([...fields, newField]);
    setFormHeight("h-[865px]");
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

  const toggleForm = (e) => {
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
  };

  const handleAddOption = (id) => {
    setFields(
      fields.map((field) => {
        if (field.id === id) {
          return {
            ...field,
            options: [...field.options, { id: Date.now(), value: "" }],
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
            ),
          };
        }
        return field;
      })
    );
  };

  const handleRemoveOption = (fieldId, optionId) => {
    console.log("Field id : ", fieldId);
    console.log("Option id : ", optionId);
    setFields(
      fields.map((field) => {
        if (field.id === fieldId) {
          if (field.options.length > 1) {
            return {
              ...field,
              options: field.options.filter((option) => option.id !== optionId),
            };
          }
        }
        return field;
      })
    );
  };

  return (
    <div>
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
                      type="text"
                      placeholder="Form Description"
                      className="block w-full p-2 text-black border-2 border-blue-200 placeholder:text-black focus:outline-none focus:border-none rounded-radius"
                      disabled
                    />
                    <input
                      type="text"
                      placeholder="description"
                      className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                    />
                  </div>
                  {fields.map((field) => {
                    switch (field.type) {
                      case "text":
                        return (
                          <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
                            <div className="flex justify-between">
                              <span className="text-black text-paragrqph18_regular">
                                Text Question
                              </span>
                              <button
                                onClick={() => handleRemoveField(field.id)}
                                className="p-1 bg-blue-200 rounded-radius"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="text-primary"
                                  width="1.2em"
                                  height="1.2em"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fill="currentColor"
                                    d="M12 2.75a2.25 2.25 0 0 0-2.122 1.5a.75.75 0 0 1-1.414-.5a3.751 3.751 0 0 1 7.073 0a.75.75 0 0 1-1.415.5A2.251 2.251 0 0 0 12 2.75M2.75 6a.75.75 0 0 1 .75-.75h17a.75.75 0 0 1 0 1.5h-17A.75.75 0 0 1 2.75 6m3.165 2.45a.75.75 0 1 0-1.497.1l.464 6.952c.085 1.282.154 2.318.316 3.132c.169.845.455 1.551 1.047 2.104c.591.554 1.315.793 2.17.904c.822.108 1.86.108 3.146.108h.879c1.285 0 2.324 0 3.146-.108c.854-.111 1.578-.35 2.17-.904c.591-.553.877-1.26 1.046-2.104c.162-.814.23-1.85.316-3.132l.464-6.952a.75.75 0 0 0-1.497-.1l-.46 6.9c-.09 1.347-.154 2.285-.294 2.99c-.137.685-.327 1.047-.6 1.303c-.274.256-.648.422-1.34.512c-.713.093-1.653.095-3.004.095h-.774c-1.35 0-2.29-.002-3.004-.095c-.692-.09-1.066-.256-1.34-.512c-.273-.256-.463-.618-.6-1.303c-.14-.705-.204-1.643-.294-2.99z"
                                  />
                                  <path
                                    fill="currentColor"
                                    d="M9.425 10.254a.75.75 0 0 1 .821.671l.5 5a.75.75 0 0 1-1.492.15l-.5-5a.75.75 0 0 1 .671-.821m5.821.821a.75.75 0 0 0-1.492-.15l-.5 5a.75.75 0 0 0 1.492.15z"
                                  />
                                </svg>
                              </button>
                            </div>
                            <div className="space-y-3">
                              <input
                                type="text"
                                placeholder="Question ?"
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />
                              <input
                                key={field.id}

                                type="text"
                                placeholder="Enter text"
                                className="block w-full p-2 border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />
                            </div>
                          </div>
                        );
                        case 'file':
                        return (
                          <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
                            <div className="flex justify-between">
                              <span className="text-black text-paragrqph18_regular">
                                Text Question
                              </span>
                              <button
                                onClick={() => handleRemoveField(field.id)}
                                className="p-1 bg-blue-200 rounded-radius"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="text-primary"
                                  width="1.2em"
                                  height="1.2em"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fill="currentColor"
                                    d="M12 2.75a2.25 2.25 0 0 0-2.122 1.5a.75.75 0 0 1-1.414-.5a3.751 3.751 0 0 1 7.073 0a.75.75 0 0 1-1.415.5A2.251 2.251 0 0 0 12 2.75M2.75 6a.75.75 0 0 1 .75-.75h17a.75.75 0 0 1 0 1.5h-17A.75.75 0 0 1 2.75 6m3.165 2.45a.75.75 0 1 0-1.497.1l.464 6.952c.085 1.282.154 2.318.316 3.132c.169.845.455 1.551 1.047 2.104c.591.554 1.315.793 2.17.904c.822.108 1.86.108 3.146.108h.879c1.285 0 2.324 0 3.146-.108c.854-.111 1.578-.35 2.17-.904c.591-.553.877-1.26 1.046-2.104c.162-.814.23-1.85.316-3.132l.464-6.952a.75.75 0 0 0-1.497-.1l-.46 6.9c-.09 1.347-.154 2.285-.294 2.99c-.137.685-.327 1.047-.6 1.303c-.274.256-.648.422-1.34.512c-.713.093-1.653.095-3.004.095h-.774c-1.35 0-2.29-.002-3.004-.095c-.692-.09-1.066-.256-1.34-.512c-.273-.256-.463-.618-.6-1.303c-.14-.705-.204-1.643-.294-2.99z"
                                  />
                                  <path
                                    fill="currentColor"
                                    d="M9.425 10.254a.75.75 0 0 1 .821.671l.5 5a.75.75 0 0 1-1.492.15l-.5-5a.75.75 0 0 1 .671-.821m5.821.821a.75.75 0 0 0-1.492-.15l-.5 5a.75.75 0 0 0 1.492.15z"
                                  />
                                </svg>
                              </button>
                            </div>
                            <div className="space-y-3">
                              <input
                                type="text"
                                placeholder="Question ?"
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />


                              <div className="flex ">
                                <button
                                  onClick={handleButtonClick}
                                  className="px-2 py-1 bg-white border border-blue-300 rounded-radius text-primary focus:outline-none"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="2em"
                                    height="2em"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      fill="currentColor"
                                      d="M17.75 16H7.17c-2.09 0-3.95-1.53-4.15-3.61A3.998 3.998 0 0 1 7 8h12.36c1.31 0 2.5.94 2.63 2.24A2.5 2.5 0 0 1 19.5 13H9c-.55 0-1-.45-1-1s.45-1 1-1h8.75c.41 0 .75-.34.75-.75s-.34-.75-.75-.75H9.14c-1.31 0-2.5.94-2.63 2.24A2.5 2.5 0 0 0 9 14.5h10.33c2.09 0 3.95-1.53 4.15-3.61A3.993 3.993 0 0 0 19.5 6.5H7.23c-2.87 0-5.44 2.1-5.71 4.96A5.505 5.505 0 0 0 7 17.5h10.75c.41 0 .75-.34.75-.75s-.34-.75-.75-.75"
                                    />
                                  </svg>
                                </button>
                                <input
                                  type="text"
                                  value={fileName}
                                  placeholder="File attachment"
                                  readOnly
                                  className="w-full ml-2 border-blue-300 focus:outline-none focus:border-none rounded-radius"
                                />
                                <input
                                  key={field.id}
                                  type="file"
                                  ref={fileInputRef}
                                  onChange={handleFileChange1}
                                  style={{ display: "none" }}
                                />
                              </div>
                            </div>
                          </div>
                        );


                        case 'date':
                        return (
                          <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
                            <div className="flex justify-between">
                              <span className="text-black text-paragrqph18_regular">
                                Text Question
                              </span>
                              <button
                                onClick={() => handleRemoveField(field.id)}
                                className="p-1 bg-blue-200 rounded-radius"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="text-primary"
                                  width="1.2em"
                                  height="1.2em"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fill="currentColor"
                                    d="M12 2.75a2.25 2.25 0 0 0-2.122 1.5a.75.75 0 0 1-1.414-.5a3.751 3.751 0 0 1 7.073 0a.75.75 0 0 1-1.415.5A2.251 2.251 0 0 0 12 2.75M2.75 6a.75.75 0 0 1 .75-.75h17a.75.75 0 0 1 0 1.5h-17A.75.75 0 0 1 2.75 6m3.165 2.45a.75.75 0 1 0-1.497.1l.464 6.952c.085 1.282.154 2.318.316 3.132c.169.845.455 1.551 1.047 2.104c.591.554 1.315.793 2.17.904c.822.108 1.86.108 3.146.108h.879c1.285 0 2.324 0 3.146-.108c.854-.111 1.578-.35 2.17-.904c.591-.553.877-1.26 1.046-2.104c.162-.814.23-1.85.316-3.132l.464-6.952a.75.75 0 0 0-1.497-.1l-.46 6.9c-.09 1.347-.154 2.285-.294 2.99c-.137.685-.327 1.047-.6 1.303c-.274.256-.648.422-1.34.512c-.713.093-1.653.095-3.004.095h-.774c-1.35 0-2.29-.002-3.004-.095c-.692-.09-1.066-.256-1.34-.512c-.273-.256-.463-.618-.6-1.303c-.14-.705-.204-1.643-.294-2.99z"
                                  />
                                  <path
                                    fill="currentColor"
                                    d="M9.425 10.254a.75.75 0 0 1 .821.671l.5 5a.75.75 0 0 1-1.492.15l-.5-5a.75.75 0 0 1 .671-.821m5.821.821a.75.75 0 0 0-1.492-.15l-.5 5a.75.75 0 0 0 1.492.15z"
                                  />
                                </svg>
                              </button>
                            </div>
                            <div className="space-y-3">
                              <input
                                type="text"
                                placeholder="Question ?"
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />
                              <input
                                key={field.id}
                                type="date"
                                className="block w-full p-2 border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />
                            </div>
                          </div>
                        );


                        case 'radio':
                        return (
                          <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
                            <div className="flex justify-between">
                              <span className="text-black text-paragrqph18_regular">
                                Text Question
                              </span>
                              <button
                                onClick={() => handleRemoveField(field.id)}
                                className="p-1 bg-blue-200 rounded-radius"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="text-primary"
                                  width="1.2em"
                                  height="1.2em"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fill="currentColor"
                                    d="M12 2.75a2.25 2.25 0 0 0-2.122 1.5a.75.75 0 0 1-1.414-.5a3.751 3.751 0 0 1 7.073 0a.75.75 0 0 1-1.415.5A2.251 2.251 0 0 0 12 2.75M2.75 6a.75.75 0 0 1 .75-.75h17a.75.75 0 0 1 0 1.5h-17A.75.75 0 0 1 2.75 6m3.165 2.45a.75.75 0 1 0-1.497.1l.464 6.952c.085 1.282.154 2.318.316 3.132c.169.845.455 1.551 1.047 2.104c.591.554 1.315.793 2.17.904c.822.108 1.86.108 3.146.108h.879c1.285 0 2.324 0 3.146-.108c.854-.111 1.578-.35 2.17-.904c.591-.553.877-1.26 1.046-2.104c.162-.814.23-1.85.316-3.132l.464-6.952a.75.75 0 0 0-1.497-.1l-.46 6.9c-.09 1.347-.154 2.285-.294 2.99c-.137.685-.327 1.047-.6 1.303c-.274.256-.648.422-1.34.512c-.713.093-1.653.095-3.004.095h-.774c-1.35 0-2.29-.002-3.004-.095c-.692-.09-1.066-.256-1.34-.512c-.273-.256-.463-.618-.6-1.303c-.14-.705-.204-1.643-.294-2.99z"
                                  />
                                  <path
                                    fill="currentColor"
                                    d="M9.425 10.254a.75.75 0 0 1 .821.671l.5 5a.75.75 0 0 1-1.492.15l-.5-5a.75.75 0 0 1 .671-.821m5.821.821a.75.75 0 0 0-1.492-.15l-.5 5a.75.75 0 0 0 1.492.15z"
                                  />
                                </svg>
                              </button>
                            </div>
                            <div className="space-y-3">
                              <input
                                type="text"
                                placeholder="Question ?"
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />
                              <div className="flex justify-end my-2">
                                <button
                                  type="button"
                                  onClick={() => handleAddOption(field.id)}
                                  className="flex items-center rounded text-primary"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="1em"
                                    height="1em"
                                    viewBox="0 0 32 32"
                                  >
                                    <path
                                      fill="currentColor"
                                      d="M16.25 3c.69 0 1.25.56 1.25 1.25V15h10.75a1.25 1.25 0 1 1 0 2.5H17.5v10.75a1.25 1.25 0 1 1-2.5 0V17.5H4.25a1.25 1.25 0 1 1 0-2.5H15V4.25c0-.69.56-1.25 1.25-1.25"
                                    />
                                  </svg>
                                  <span className="pl-1">Add more</span>
                                </button>
                              </div>
                              {field.options.map((option) => (
                                <div
                                  key={option.id}

                                  className="flex items-center mb-2 space-x-2"
                                >
                                  <input
                                    type="radio"
                                    name={`radio-${field.id}`}
                                    className="p-3 border-blue-200"
                                  />
                                  <input
                                    type="text"
                                    placeholder="Option"
                                    value={option.value}
                                    onChange={(e) =>
                                      handleOptionChange(
                                        field.id,
                                        option.id,
                                        e.target.value
                                      )
                                    }
                                    className="block w-full p-2 border-2 border-blue-200 rounded"
                                  />

                                  {field.options.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleRemoveOption(field.id, option.id)
                                      }
                                      className="text-red-600 rounded"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="2em"
                                        height="2em"
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          fill="currentColor"
                                          d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
                                        />
                                      </svg>
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        );


                        case 'checkbox':
                        return (
                          <div className="space-y-3 bg-blue-100 py-7 px-7 rounded-radius" key={field.id}>
                            <div className="flex justify-between">
                              <span className="text-black text-paragrqph18_regular">
                                Text Question
                              </span>
                              <button
                                onClick={() => handleRemoveField(field.id)}
                                className="p-1 bg-blue-200 rounded-radius"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="text-primary"
                                  width="1.2em"
                                  height="1.2em"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fill="currentColor"
                                    d="M12 2.75a2.25 2.25 0 0 0-2.122 1.5a.75.75 0 0 1-1.414-.5a3.751 3.751 0 0 1 7.073 0a.75.75 0 0 1-1.415.5A2.251 2.251 0 0 0 12 2.75M2.75 6a.75.75 0 0 1 .75-.75h17a.75.75 0 0 1 0 1.5h-17A.75.75 0 0 1 2.75 6m3.165 2.45a.75.75 0 1 0-1.497.1l.464 6.952c.085 1.282.154 2.318.316 3.132c.169.845.455 1.551 1.047 2.104c.591.554 1.315.793 2.17.904c.822.108 1.86.108 3.146.108h.879c1.285 0 2.324 0 3.146-.108c.854-.111 1.578-.35 2.17-.904c.591-.553.877-1.26 1.046-2.104c.162-.814.23-1.85.316-3.132l.464-6.952a.75.75 0 0 0-1.497-.1l-.46 6.9c-.09 1.347-.154 2.285-.294 2.99c-.137.685-.327 1.047-.6 1.303c-.274.256-.648.422-1.34.512c-.713.093-1.653.095-3.004.095h-.774c-1.35 0-2.29-.002-3.004-.095c-.692-.09-1.066-.256-1.34-.512c-.273-.256-.463-.618-.6-1.303c-.14-.705-.204-1.643-.294-2.99z"
                                  />
                                  <path
                                    fill="currentColor"
                                    d="M9.425 10.254a.75.75 0 0 1 .821.671l.5 5a.75.75 0 0 1-1.492.15l-.5-5a.75.75 0 0 1 .671-.821m5.821.821a.75.75 0 0 0-1.492-.15l-.5 5a.75.75 0 0 0 1.492.15z"
                                  />
                                </svg>
                              </button>
                            </div>
                            <div className="space-y-3">
                              <input
                                type="text"
                                placeholder="Question ?"
                                className="block w-full p-2 text-black border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                              />
                              <div className="flex justify-end my-2">
                                <button
                                  type="button"
                                  onClick={() => handleAddOption(field.id)}
                                  className="flex items-center rounded text-primary"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="1em"
                                    height="1em"
                                    viewBox="0 0 32 32"
                                  >
                                    <path
                                      fill="currentColor"
                                      d="M16.25 3c.69 0 1.25.56 1.25 1.25V15h10.75a1.25 1.25 0 1 1 0 2.5H17.5v10.75a1.25 1.25 0 1 1-2.5 0V17.5H4.25a1.25 1.25 0 1 1 0-2.5H15V4.25c0-.69.56-1.25 1.25-1.25"
                                    />
                                  </svg>
                                  <span className="pl-1">Add more</span>
                                </button>
                              </div>
                              {field.options.map((option) => (
                                <div
                                  key={option.id}

                                  className="flex items-center mb-2 space-x-2"
                                >
                                  <input
                                    type="checkbox"
                                    className="p-3 border border-blue-200 rounded-md"
                                  />
                                  <input
                                    type="text"
                                    placeholder="Option"
                                    value={option.value}
                                    onChange={(e) =>
                                      handleOptionChange(
                                        field.id,
                                        option.id,
                                        e.target.value
                                      )
                                    }
                                    className="block w-full p-2 border-2 border-blue-200 focus:outline-none focus:border-none rounded-radius"
                                  />
                                  {field.options.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleRemoveOption(field.id, option.id)
                                      }
                                      className="text-red-600 rounded"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="2em"
                                        height="2em"
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          fill="currentColor"
                                          d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
                                        />
                                      </svg>
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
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
                          <rect width="18" height="15" x="3" y="6" rx="2" />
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
                        <circle cx="16" cy="16" r="10" fill="currentColor" />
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
    </div>
  )
}

export default Dynamicform