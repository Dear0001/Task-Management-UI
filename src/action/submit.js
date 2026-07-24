'use server'
import { SubmitTask, UploadFile } from '@/service/Task.Service';

export const handleSubmitTask = async (formData) => {
    try {
        const file = formData.get('file');
        const taskId = formData.get('task_id');

        const fileResponse = await UploadFile(file);
        console.log('File upload response:', fileResponse);

        const taskData = {
            taskId,
            attachment: fileResponse.fileUrl
        };
        const taskResponse = await SubmitTask(taskData);
        console.log('Task submission response:', taskResponse);

        return taskResponse;
    } catch (error) {
        console.error('Error handling task submission:', error);
        throw error;
    }
};
