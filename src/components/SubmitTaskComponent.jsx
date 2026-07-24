'use client'
import FormDetailTaskOwnerView from '@/components/FormDetailTaskOwnerView';
import FormDetailTaskViewByDeveloper from '@/components/FormDetailTaskViewByDeveloper';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

const SubmitTaskComponent = ({submitTask}) => {
    const [files, setFiles] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isOwner, setIsOwner] = useState(true);

    const handleFileUpload = (event) => {
        const selectedFiles = Array.from(event.target.files);

        const fileTypes = {
            'ppt': '/assets/icons/ppt-document.svg',
            'pptx': '/assets/icons/ppt-document.svg',
            'xls': '/assets/icons/excel-document.svg',
            'xlsx': '/assets/icons/excel-document.svg',
            'zip': '/assets/icons/zip.svg',
            'rar': '/assets/icons/rar.svg',
            'txt': '/assets/icons/txt-document.svg',
            'doc': '/assets/icons/word-document.svg',
            'docx': '/assets/icons/word-document.svg',
            'pdf': '/assets/icons/pdf-document.svg',
            'jpeg': '/assets/icons/image-file.svg',
            'jpg': '/assets/icons/image-file.svg',
            'png': '/assets/icons/image-file.svg',
            'svg': '/assets/icons/svg.svg'
        };

        const newFiles = selectedFiles.map(file => {
            const extension = file.name.split('.').pop().toLowerCase();
            return {
                name: file.name,
                type: extension,
                icon: fileTypes[extension] || '/assets/icons/Drive.svg'
            };
        });

        setFiles([...files, ...newFiles]);
    };

    const removeFile = (index) => {
        const updatedFiles = files.filter((file, i) => i !== index);
        setFiles(updatedFiles);
    };

    const handleTurnInClick = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            alert('Files submitted!');
        }, 1000);
    };
    const router = useRouter();
  return (
    <div>
        {isOwner ? (
                <FormDetailTaskOwnerView
                    files={files}
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                    handleTurnInClick={handleTurnInClick}
                    isSubmitting={isSubmitting}
                />
            ) : (
                <FormDetailTaskViewByDeveloper
                    files={files}
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                    handleTurnInClick={handleTurnInClick}
                    isSubmitting={isSubmitting}
                />
            )}
    </div>
  )
}

export default SubmitTaskComponent