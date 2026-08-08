import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { updatePostRecruitmentAction } from '@/action/recruitment-postAction';
import { getAllProject } from '@/service/project.service';

const EditRecruitmentPostForm = ({ post }) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState([]);
    const [formValues, setFormValues] = useState({
        title: post?.title || '',
        description: post?.description || '',
        fee: post?.fee || '',
        applicationTitle: post?.applicationTitle || '',
        projectId: post?.projectId ?? null,
    });
    const [isClosed, setIsClosed] = useState(post?.status === 'CLOSED');

    useEffect(() => {
        if (!post?.companyId) return;
        getAllProject(post.companyId).then((res) => setProjects(res?.payload || []));
    }, [post?.companyId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);

        try {
            const payload = {
                ...formValues,
                image: post?.image,
                postData: post?.postData,
                roleId: post?.roleId,
                status: isClosed ? 'CLOSED' : 'OPEN',
            };
            const res = await updatePostRecruitmentAction(post?.postRecruitmentId, payload);
            if (res?.code === 200) {
                document.getElementById(`editRecruitment${post?.postRecruitmentId}`).close();
                toast.success('Post updated successfully!');
                router.refresh();
            } else {
                toast.error(res?.detail || 'Failed to update post.');
            }
        } catch (error) {
            console.error('Error updating post:', error);
            toast.error('Failed to update post.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                type="button"
                className="w-[98px] h-[32px] flex items-center justify-center text-paragraph14_medium text-white bg-primary rounded-[50px] px-3 py-1"
                onClick={() => document.getElementById(`editRecruitment${post?.postRecruitmentId}`).showModal()}
            >
                Edit
            </button>
            <dialog id={`editRecruitment${post?.postRecruitmentId}`} className="modal">
                <div className="modal-box no-scrollbar max-w-[600px] relative top-[25px]">
                    <div className="px-10 bg-white shadow-none rounded-radius">
                        <h1 className="flex justify-start w-full mt-5 font-bold text-sub_header_regular text-primary">
                            Edit Recruitment Post
                        </h1>
                        <hr className="mt-7 border-primary opacity-30" />
                        <form onSubmit={handleSubmit}>
                            <div className="w-full pt-4 pb-4">
                                <label className="text-label_color text-start">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formValues.title}
                                    onChange={handleChange}
                                    required
                                    className="pl-[15px] mt-2 mb-4 border-primary font-normal border-opacity-30 text-black border w-full h-[54px] rounded-radius"
                                />
                                <label className="text-label_color text-start">Application Title</label>
                                <input
                                    type="text"
                                    name="applicationTitle"
                                    value={formValues.applicationTitle}
                                    onChange={handleChange}
                                    required
                                    className="pl-[15px] mt-2 mb-4 border-primary font-normal border-opacity-30 text-black border w-full h-[54px] rounded-radius"
                                />
                                {projects?.length > 0 && (
                                    <>
                                        <label className="text-label_color text-start">Project</label>
                                        <select
                                            value={formValues.projectId ?? ''}
                                            onChange={(e) => setFormValues((prev) => ({ ...prev, projectId: e.target.value ? Number(e.target.value) : null }))}
                                            className="pl-[15px] mt-2 mb-4 border-primary font-normal border-opacity-30 text-black border w-full h-[54px] rounded-radius"
                                        >
                                            <option value="">Company-wide (all projects)</option>
                                            {projects.map((project) => (
                                                <option key={project.projectId} value={project.projectId}>
                                                    {project.projectName}
                                                </option>
                                            ))}
                                        </select>
                                    </>
                                )}
                                <label className="text-label_color text-start">Fee</label>
                                <input
                                    type="text"
                                    name="fee"
                                    value={formValues.fee}
                                    onChange={handleChange}
                                    required
                                    className="pl-[15px] mt-2 mb-4 border-primary font-normal border-opacity-30 text-black border w-full h-[54px] rounded-radius"
                                />
                                <label className="text-label_color text-start">Description</label>
                                <textarea
                                    name="description"
                                    value={formValues.description}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    className="pl-[15px] pt-3 mt-2 mb-4 border-primary font-normal border-opacity-30 text-black border w-full rounded-radius"
                                />
                                <label className="flex items-center gap-2 mb-4 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={isClosed}
                                        onChange={(e) => setIsClosed(e.target.checked)}
                                    />
                                    <span className="text-label_color">No longer accepting applications</span>
                                </label>
                                <div className="flex items-center justify-end gap-2 py-3">
                                    <button
                                        type="button"
                                        onClick={() => document.getElementById(`editRecruitment${post?.postRecruitmentId}`).close()}
                                        className="px-6 py-3 bg-white border rounded-radius text-paragraph14_medium text-gray_slate border-primary border-opacity-30 hover:bg-white"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="px-6 py-3 font-bold text-white bg-primary hover:bg-blue-500 border-1 hover:cursor-pointer text-paragraph14_medium bottom-9 rounded-radius"
                                    >
                                        {loading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </dialog>
        </>
    );
};

export default EditRecruitmentPostForm;
