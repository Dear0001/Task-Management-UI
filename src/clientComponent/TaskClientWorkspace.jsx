'use client'
import { useState,useEffect } from 'react';
import { useRouter } from 'next/navigation';
import EmptyState from '@/components/ui/EmptyState';
function TaskClientWorkspace({ data }) {
    const router = useRouter();
    const payload = Array.isArray(data?.payload) ? data.payload : [];
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCompany, setSelectedCompany] = useState('');
    const [filteredData, setFilteredData] = useState(payload);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const handleSearchChange = (e) => {
        const term = e.target.value;
        setSearchTerm(term);
        filterData(term, selectedCompany, selectedStatus, startDate, endDate);
    };

    const handleCompanyClick = (companyName) => {
        setSelectedCompany(companyName === 'All' ? '' : companyName);
        filterData(searchTerm, companyName === 'All' ? '' : companyName, selectedStatus, startDate, endDate);
    };

    const handleSelectStatus = (taskStatus) => {
        setSelectedStatus(taskStatus === 'All' ? '' : taskStatus);
        filterData(searchTerm, selectedCompany, taskStatus === 'All' ? '' : taskStatus, startDate, endDate);
    };

    const handleStartDateChange = (e) => {
        const date = e.target.value;
        setStartDate(date);
        filterData(searchTerm, selectedCompany, selectedStatus, date, endDate);
    };

    const handleEndDateChange = (e) => {
        const date = e.target.value;
        setEndDate(date);
        filterData(searchTerm, selectedCompany, selectedStatus, startDate, date);
    };

    const filterData = (term, company, status, start, end) => {
        let filtered = [...payload];

        if (term) {
            filtered = filtered.filter((item) =>
                item?.taskName?.toLowerCase().includes(term.toLowerCase())
            );
        }

        if (company) {
            filtered = filtered.filter((item) => item.companyName === company);
        }

        if (status) {
            filtered = filtered.filter((item) => item.taskStatus === status);
        }

        if (start) {
            const startDateObj = new Date(start);
            filtered = filtered.filter((item) => {
                const createdDate = new Date(item.createdAt);
                return createdDate.toLocaleDateString('en-GB') === startDateObj.toLocaleDateString('en-GB');
            });
        }

        if (end) {
            const endDateObj = new Date(end);
            filtered = filtered.filter((item) => {
                const dueDate = new Date(item.dueDate);
                return dueDate.toLocaleDateString('en-GB') === endDateObj.toLocaleDateString('en-GB');
            });
        }

        setFilteredData(filtered);
        setCurrentPage(1); // Reset to first page when filters change
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCompany('');
        setSelectedStatus('');
        setStartDate('');
        setEndDate('');
        setFilteredData(payload);
        setCurrentPage(1); // Reset to first page when clearing filters
    };

    useEffect(() => {
        const next = Array.isArray(data?.payload) ? data.payload : [];
        setFilteredData(next);
    }, [data]);

    const handleNavigate = (taskId) => {
        router.push(`/company/company-detail/3/project-detail/1/task-detail/${taskId}`);
    };

    const uniqueCompanyNames = [...new Set(payload.map((item) => item.companyName))];
    const uniqueStatus = [...new Set(payload.map((item) => item.taskStatus))];
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear() % 100}`;
        return formattedDate;
    };

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Calculate total number of pages
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    return (
        <main>
            <div className='h-[811px] bg-white mx-11 mt-11 p-4 shadow-sm rounded-t-btn border border-gray-200'>
                <div className='lg:mx-8 md:mx-8'>
                    <h1 className="block mt-4 md:text-sub_header_medium text-primary">
                        Task
                    </h1>
                    <div className='flex items-center justify-between mt-6'>
                        <div className="relative max-w-xl">
                            <input
                                className="appearance-none text-sm md:text-base p-4 pl-10 text-gray_slate border border-gray-200 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-300 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 w-full md:w-[355px] h-[43px]"
                                id="search"
                                type="search"
                                placeholder="Search task"
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                            <div className="absolute inset-y-0 left-0 flex items-center">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 ml-4 text-placeholder_color hover:text-gray-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                        </div>

                        <div className='items-center justify-between text-base text-gray-700 md:flex mt:pt-4 md:gap-8'>
                            <div className=" dropdown">
                                <div tabIndex={0} role="button" className="text-gray_slate justify-between bg-white border border-gray-200 text-sm shadow-sm rounded-lg px-4 py-2.5 inline-flex items-center w-[218px] md:w-[218px] h-[43px]">
                                    Company Name
                                    <img src="/assets/Vector (1).svg" className="md:ml-14" />
                                </div>
                                <ul tabIndex={0} className="dropdown-content z-[1] p-2 shadow bg-base-100 rounded-box w-[218px] h-[120px] mt-1 overflow-x-auto">
                                  <li onClick={() => handleCompanyClick('All')}>
                                        <div className="flex items-center mt-3 hover:cursor-pointer">
                                            <input id={`all`} type="radio" name="company-radio" className="w-4 h-4 ml-2 text-blue-600 bg-white border-gray-500 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-blue-600 dark:border-gray-600" />
                                            <label htmlFor={`all`} className="text-gray-900 ms-2 text-paragraph14_regular dark:text-gray-300">All</label>
                                        </div>
                                    </li>
                                    {uniqueCompanyNames?.map((item, index) => (
                                        <li key={index} onClick={() => handleCompanyClick(item)}>
                                            <div className="flex items-center mt-3 hover:cursor-pointer">
                                                <input id={`company-radio-${index}`} type="radio" value={item} name="company-radio" className="w-4 h-4 ml-2 text-blue-600 bg-white border-gray-500 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-blue-600 dark:border-gray-600" />
                                                <label htmlFor={`company-radio-${index}`} className="text-gray-900 ms-2 text-paragraph14_regular dark:text-gray-300">{item}</label>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className=" dropdown">
                                <div tabIndex={0} role="button" className="text-gray_slate  justify-between bg-white border border-gray-200 text-sm shadow-sm rounded-lg px-2 py-2.5 inline-flex items-center w-[218px] lg:w-[218px] md:w-[218px] h-[43px]">
                                    Status
                                    <img src="/assets/Vector (1).svg" className="md:ml-32" />
                                </div>
                                <ul tabIndex={0} className="dropdown-content z-[1] p-2 shadow bg-base-100 rounded-box w-[218px] h-[150px] mt-1">
                                <li className='text-center hover:cursor-pointer' onClick={() => handleSelectStatus('All')}>All</li>
                                    {uniqueStatus?.map((item, index) => (
                                        <li key={index}>
                                            <div onClick={() => handleSelectStatus(item)} className="flex items-center justify-center mt-2 text-center rounded-full hover:cursor-pointer">
                                                <span className={`${item === "completed" ? "bg-green-500 text-white" : item === "onProgress" ? "bg-purple-500 text-white" : "bg-orange-500 text-white"} rounded-full w-[140px]`}>
                                                    {item}
                                                </span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="relative w-full md:w-auto">
                                <div htmlFor="from" className="absolute flex items-center mt-2 bg-white pointer-events-none inset-y-2 end-3 h-fit">
                                    {
                                        startDate.length >0 ?(
                                            <p className="text-gray_slate text-sm mr-[8px] mb-1 "></p>
                                        ):(
                                            <p className="text-gray_slate text-Paragraph14_regular mr-[98px] mb-1 ">From</p>
                                        )
                                    }
                                    <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2.61133 9C2.61133 7.11438 2.61133 6.17157 3.19711 5.58579C3.7829 5 4.72571 5 6.61133 5H13.6337C15.5193 5 16.4621 5 17.0479 5.58579C17.6337 6.17157 17.6337 7.11438 17.6337 9V9.16667H2.61133V9Z" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" />
                                        <rect x="2.61133" y="5" width="15.0224" height="12.5" rx="2" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" />
                                        <path d="M7.61816 13.3335H12.6256" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
                                        <path d="M6.78418 2.5L6.78418 5.83333" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
                                        <path d="M13.4609 2.5L13.4609 5.83333" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <input id="from"  type="date"  value={startDate} onChange={handleStartDateChange} name="from" className="shadow-sm pl-5 bg-white border border-gray-200 text-gray_slate sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 h-[43px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Select date" />
                            </div>
                            <div className="relative w-full md:w-auto">
                                <div htmlFor="to" className="absolute flex items-center mt-2 bg-white pointer-events-none inset-y-2 end-3 h-fit">
                                    {
                                        endDate.length >0 ?(
                                            <p className="text-gray_slate text-sm mr-[8px] mb-1 "></p>
                                        ):(
                                            <p className="mb-1 text-gray_slate text-Paragraph14_regular mr-[98px] ">To &nbsp;&nbsp;</p>
                                        )
                                    }
                                    <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2.61133 9C2.61133 7.11438 2.61133 6.17157 3.19711 5.58579C3.7829 5 4.72571 5 6.61133 5H13.6337C15.5193 5 16.4621 5 17.0479 5.58579C17.6337 6.17157 17.6337 7.11438 17.6337 9V9.16667H2.61133V9Z" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" />
                                        <rect x="2.61133" y="5" width="15.0224" height="12.5" rx="2" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" />
                                        <path d="M7.61816 13.3335H12.6256" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
                                        <path d="M6.78418 2.5L6.78418 5.83333" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
                                        <path d="M13.4609 2.5L13.4609 5.83333" stroke="#797474" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <input id="to"  type="date" value={endDate} onChange={handleEndDateChange} name="to" className="shadow-sm pl-5 bg-red-300 border border-gray-200 text-gray_slate sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 h-[43px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Select date" />
                            </div>
                            <div className='flex justify-center'>
                                  <button onClick={clearFilters}  className='w-10 text-primary text-paragrqph18_regular hover:cursor-pointer'>clear</button>
                          
                            </div>
                        </div>
                    </div>
                     <div className='mt-10'>
                        <div className="relative h-[630px] overflow-y-auto no-scrollbar shadow-sm rounded-t-lg md:rounded-t-lg ">
                        {currentItems?.length>0?(
                            <table className="w-full text-left border border-blue-100 md:w-full rtl:text-right snap-y">
                            <thead className="text-gray-700 uppercase bg-blue-100 lg:text-paragraph14_medium rounded-t-btn dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                <th scope="col" className="px-6 py-4 text-center">ID</th>
                                <th scope="col" className="px-6 py-4 text-center">Task Name</th>
                                <th scope="col" className="px-6 py-4 text-center">Company Name</th>
                                <th scope="col" className="px-6 py-4 text-center">Status</th>
                                <th scope="col" className="px-6 py-4 text-center">From</th>
                                <th scope="col" className="px-6 py-4 text-center">To</th>
                                <th scope="col" className="px-6 py-4 text-center">Attachment</th>
                                </tr>
                            </thead>
                            <tbody>
                                
                                    {currentItems?.map((task, index) => (
                                        <tr onClick={() => handleNavigate(task?.taskId)} key={index} className="bg-white border-b border-blue-100 cursor-pointer md:text-paragraph14_regular dark:bg-gray-800">
                                            <td scope="row" className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                            {index + 1}
                                            </td>
                                            <td scope="row" className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                            {task.taskName}
                                            </td>
                                            <td scope="row" className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                            {task.companyName}
                                            </td>
                                            <td scope="row" className="px-6 py-4 text-center whitespace-nowrap">
                                                <div className={`px-4 inline-flex leading-5 rounded-full w-32 items-center justify-center ${
                                                    task.taskStatus === "completed"
                                                        ? "bg-green-500 text-white"
                                                        : task.taskStatus === "onProgress"
                                                            ? "bg-purple-500 text-white"
                                                            : "bg-orange-500  text-white"
                                                }`}>
                                                    {task.taskStatus}
                                                </div>
                                            </td>
        
                                            <td scope="row" className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                            {formatDate(task.createdAt)}
                                            </td>
                                            <td scope="row" className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                            {formatDate(task.dueDate)}
                                            </td>
                                            <td scope="row" className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white">
                                            {task.attachment}
                                            </td>
                                        </tr>
                                        ))
                               
                               }
                            </tbody>
                            </table>
                        ):( 
                            <EmptyState title="No tasks match" description="Try adjusting filters or check back later." />
                        )}
                        </div>
                     </div>

                   
                </div>
                <div className='flex justify-end'>
                                <div className="flex justify-center mt-4 space-x-2">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`px-3 py-1 text-sm md:text-base rounded-md border border-gray-300 bg-primary text-white ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => paginate(index + 1)}
                                className={`px-3 py-1 text-sm md:text-base rounded-md border border-gray-300 bg-primary text-white ${currentPage === index + 1 ? 'bg-gray-100' : ''}`}
                            >
                                {index + 1}
                            </button>
                        ))}
                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`px-3 py-1 text-sm md:text-base rounded-md border border-gray-300 bg-primary text-white ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Next
                        </button>
                    </div>
                    
                </div>
            </div>



          
        </main>
    );
}

export default TaskClientWorkspace;
