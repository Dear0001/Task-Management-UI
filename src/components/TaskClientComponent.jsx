"use client";
import React, { useState } from "react";
import FormDetailTaskOwnerView from "@/components/FormDetailTaskOwnerView";
import FormDetailTaskViewByDeveloper from "@/components/FormDetailTaskViewByDeveloper";
import { handleSubmitTask } from "@/action/submit"; // Assuming this action handles task submission

const TaskClientComponent = ({
  roleUser,
  isManager,
  datacountUser,
  taskId,
  submitdatabyTaskId,
}) => {
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);

    const fileTypes = {
      ppt: "/assets/icons/ppt-document.svg",
      pptx: "/assets/icons/ppt-document.svg",
      xls: "/assets/icons/excel-document.svg",
      xlsx: "/assets/icons/excel-document.svg",
      zip: "/assets/icons/zip.svg",
      rar: "/assets/icons/rar.svg",
      txt: "/assets/icons/txt-document.svg",
      doc: "/assets/icons/word-document.svg",
      docx: "/assets/icons/word-document.svg",
      pdf: "/assets/icons/pdf-document.svg",
      jpeg: "/assets/icons/image-file.svg",
      jpg: "/assets/icons/image-file.svg",
      png: "/assets/icons/image-file.svg",
      svg: "/assets/icons/svg.svg",
    };

    const newFiles = selectedFiles.map((file) => {
      const extension = file.name.split(".").pop().toLowerCase();

      if (!fileTypes[extension]) {
        alert(`File type ${extension} is not supported.`);
        return null;
      }

      return {
        taskId: taskId,
        file,
        name: file.name,
        type: extension,
        icon: fileTypes[extension] || "/assets/icons/Drive.svg",
      };
    });

    setFiles([...files, ...newFiles.filter((file) => file !== null)]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleTurnInClick = async () => {
    setIsSubmitting(true);

    if (files.length === 0) {
      alert("Please add files before submitting.");
      setIsSubmitting(false);
      return;
    }

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i].file;
        const formData = new FormData();
        formData.append("file", file);
        formData.append("task_id", taskId);

        const response = await handleSubmitTask(formData);

        setUploadedFiles((prev) => [...prev, file.name]);
      }

      setFiles([]);
      alert("Files submitted successfully!");
    } catch (error) {
      console.error("Error submitting files:", error);
      alert(`Failed to submit file: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {roleUser ? (
        <FormDetailTaskOwnerView
          files={files}
          handleFileUpload={handleFileUpload}
          removeFile={removeFile}
          handleTurnInClick={handleTurnInClick}
          isSubmitting={isSubmitting}
          datacountUser={datacountUser}
          submitdatabyTaskId={submitdatabyTaskId}
          isManager={isManager}
        />
      ) : (
        <FormDetailTaskViewByDeveloper
          files={files}
          handleFileUpload={handleFileUpload}
          removeFile={removeFile}
          handleTurnInClick={handleTurnInClick}
          isSubmitting={isSubmitting}
          submitdatabyTaskId={submitdatabyTaskId}
        />
      )}
    </div>
  );
};

export default TaskClientComponent;
