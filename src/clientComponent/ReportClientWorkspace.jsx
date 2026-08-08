'use client'
import { useState, useEffect } from 'react';
import Image from 'next/image';
import ReportDetailComponent from '@/components/ReportDetailComponent'; 
import { GetAllUserById } from '@/service/User.service';
function ReportClientWorkspace({ datatableReport }) {

    // State variables for managing search and filter inputs
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCompany, setSelectedCompany] = useState('');
    const [price, setPrice] = useState('');
    const [date, setDate] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);
    const [filteredData, setFilteredData] = useState(datatableReport?.payload);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Extract unique company names from datatableReport
    const uniqueCompanyNames = Array.from(
        new Set(datatableReport?.payload?.map((report) => report.companyName))
    );

    // Effect hook to filter data based on search and filter inputs
    useEffect(() => {
        filterData(searchTerm, selectedCompany, price, date);
    }, [searchTerm, selectedCompany, price, date]);

    // Open modal with selected report details
    const handleOpenModal = (report) => {
        console.log(" report modal ",report)
        setSelectedReport(report);
        setIsModalOpen(!isModalOpen);
    };

    // Close modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedReport(null);
    };

    // Format date to DD/MM/YYYY
    const formatDate = (dateTimeStr) => {
        const date = new Date(dateTimeStr);
        const day = String(date.getUTCDate()).padStart(2, '0');
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const year = date.getUTCFullYear();
        return `${day}/${month}/${year}`;
    };

    // Handle changes in search input
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

   // Handle company selection from dropdown
const handleCompanyClick = (companyName) => {
    setSelectedCompany(companyName === 'All' ? '' : companyName);
};

    // Handle price input change
    const handlePriceChange = (e) => {
        setPrice(e.target.value);
    };

    // Handle date input change
    const handleDateChange = (e) => {
        setDate(e.target.value);
    };
    useEffect(() => {
        const fetchData = async () => {
            try {
                const user = await GetAllUserById(someId); 
                console.log('User:', user);
            } catch (error) {
                console.error('Error fetching user:', error);
            }
        };

        fetchData();
    }, []);

  // Filter data based on search and filter inputs
const filterData = (term, company, price, date) => {
    let filtered = datatableReport.payload;

    if (term) {
        filtered = filtered.filter((item) =>
            (item.firstName && item.firstName.toLowerCase().includes(term.toLowerCase())) ||
            (item.lastName && item.lastName.toLowerCase().includes(term.toLowerCase()))
        );
    }

    if (company) {
        filtered = filtered.filter((item) => item.companyName === company);
    }

    if (price) {
        filtered = filtered.filter((item) => parseFloat(item.price) === parseFloat(price));
    }

    if (date) {
        filtered = filtered.filter((item) => item.createdAt.includes(date));
    }

    setFilteredData(filtered);
};


    // Clear all filters and reset data
    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCompany('');
        setPrice('');
        setDate('');
        setFilteredData(datatableReport?.payload); // Reset to original data
    };
    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData?.slice(indexOfFirstItem, indexOfLastItem);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Calculate total number of pages
    const totalPages = Math.ceil(filteredData?.length / itemsPerPage);



    return (
        <main>
            <div className='min-h-[811px] bg-white mx-4 sm:mx-6 lg:mx-11 mt-6 lg:mt-11 p-4 shadow-sm rounded-t-btn border border-gray-200'>
                <div className='lg:mx-8'>
                    <h1 className="block mt-4 md:text-sub_header_medium text-primary">
                        Report
                    </h1>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between mt-6 ">
                            <div className="relative max-w-xl">
                                    <input
                                        className="appearance-none text-sm md:text-base p-4 pl-10 text-gray_slate border border-gray-200 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-300 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 w-full md:w-[355px] h-[43px]"
                                        id="search"
                                        type="search"
                                        placeholder="Search bug hunter name "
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
                            <div className="flex flex-col md:flex-row md:items-center justify-between text-base text-gray-700 gap-3 md:gap-5">
                            
                                <div className=" dropdown">
                                    <div tabIndex={0} role="button" className="text-gray_slate justify-between bg-white border border-gray-200 text-sm shadow-sm rounded-lg px-4 py-2.5 inline-flex items-center w-full md:w-[218px] h-[43px]">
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

                                <div>
                                    <input
                                        type="text"
                                        id="price"
                                        className="shadow-sm pl-5 bg-white border border-gray-200 text-gray_slate text-paragraph16_regular rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full md:w-[218px] md:h-[43px] p-2.5  dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blu-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                        placeholder="Price"
                                        value={price}
                                        onChange={handlePriceChange}
                                    />
                                </div>

                                <div className="relative">
                                    <div className="absolute inset-y-3 end-3 h-fit bg-white mt-3 flex items-center pointer-events-none">
                                        <svg
                                            width="21"
                                            height="20"
                                            viewBox="0 0 21 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                clipRule="evenodd"
                                                d="M4.33464 1.66675C3.68927 1.66675 3.16797 2.18805 3.16797 2.83342V3.33341H17.8346V2.83342C17.8346 2.18805 17.3133 1.66675 16.6679 1.66675H4.33464ZM3.16797 5.00008V16.6667C3.16797 17.3121 3.68927 17.8334 4.33464 17.8334H16.6679C17.3133 17.8334 17.8346 17.3121 17.8346 16.6667V5.00008H3.16797ZM13.3171 10.2351C13.7041 9.84803 14.3372 9.84803 14.7242 10.2351L15.6606 11.1714C16.0477 11.5585 16.0477 12.1916 15.6606 12.5787L14.7242 13.515C14.3372 13.9021 13.7041 13.9021 13.3171 13.515C12.93 13.1279 12.93 12.4948 13.3171 12.1078L13.6731 11.7517L13.3171 11.3956C12.93 11.0086 12.93 10.3755 13.3171 9.98849V10.2351Z"
                                                fill="#C4C4C4"
                                            />
                                        </svg>
                                    </div>
                                    <input
                                        type="date"
                                        id="date"
                                        className="shadow-sm bg-white border border-gray-200 text-gray_slate text-paragraph16_regular rounded-md focus:ring-blue-500 focus:border-blue-500 block w-full md:w-[218px] md:h-[43px] p-2.5  dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blu-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                        value={date}
                                        onChange={handleDateChange}
                                    />
                                </div>
                                <div className='flex justify-center'>
                                    <button onClick={clearFilters}  className='w-10 text-primary text-paragrqph18_regular hover:cursor-pointer'>clear</button>
                            
                                </div>
                            
                            </div>
                            
                        </div>
                        <div className="mt-10 " >
                        
                        <div className="relative max-h-[630px] overflow-y-auto overflow-x-auto no-scrollbar shadow-sm rounded-t-lg md:rounded-t-lg ">
                        {currentItems?.length > 0 ? (
                            <table className="w-full min-w-[760px] text-left rtl:text-right border border-blue-100 ">
                            <thead className="lg:text-paragraph14_medium text-gray-700 rounded-t-btn uppercase bg-blue-100 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                <th scope="col" className="px-6 py-4 text-center" >
                                    ID
                                </th>
                                <th scope="col" className="px-6 py-4 text-center">
                                    Bug hunter Name
                                </th>
                                <th scope="col" className="px-6 py-4 text-center">
                                    Company Name
                                </th>
                                <th scope="col" className="px-6 py-4 text-center">
                                    Price
                                </th>
                                <th scope="col" className="px-6 py-4 text-center">
                                    Location
                                </th>
                                <th scope="col" className="px-6 py-4 text-center">
                                    Date
                                </th>
                                <th scope="col" className="px-6 py-4 text-center">
                                    Problem
                                </th>
                                </tr>
                            </thead>
                            <tbody className="">
                                
                               {currentItems?.map((report, index) => (
                                    <tr key={report?.reportId}
                                    onClick={()=>handleOpenModal(report)}
                                    // onClick={() => handleNavigate(report.reportId)} key={index}
                                    className="bg-white border-b md:text-paragraph14_regular dark:bg-gray-800 border-blue-100 cursor-pointer"
                                    >
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {index + 1}
                                    </td>
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {report.firstName} {report.lastName}
                                    </td>
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {report.companyName}
                                    </td>
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {report.price}$
                                    </td>
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {report.location}
                                    </td>
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-center text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {formatDate(report.createdAt)}
                                    </td>
                                    <td
                                        scope="row"
                                        className="px-6 py-4 text-left text-gray-900 whitespace-nowrap dark:text-white flex justify-center"
                                    >{report.problem&& report.problem.length > 25 ? `${report.problem.slice(0, 25)}...` : report.problem}
                                       
                                    </td>
                                    </tr>
                                ))}
                                
                               
                                
                                
                            </tbody>
                            </table>
                            ) : ( 
                                <div className='relative p-20 mt-[68px] flex justify-center'> 
                                    <Image
                                src={"/assets/images/No_data_found.png"}
                                alt="No Data Found"
                                width={300}
                                height={300}
                                  // Added mx-auto class for centering the image horizontally
                                /></div>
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
            {isModalOpen && (
                            <div className="fixed inset-0 flex items-center justify-center z-50">
                            <div
                                className="absolute inset-0 bg-black opacity-50"
                                onClick={handleCloseModal}
                            ></div>
                            <div className="relative bg-white rounded-[20px] z-10 w-[92vw] max-w-[600px] max-h-[85vh] overflow-y-auto">
                                <button
                                onClick={handleCloseModal}
                                className="absolute top-0 right-0 m-2 text-gray-500"
                                >
                                <div className="float-end pt-[10px] pr-[10px] opacity-50 hover:opacity-100">
                                    <img src="/assets/close.svg" alt="Close icon" />
                                </div>
                                </button>
                                <ReportDetailComponent datareport={selectedReport} onClose={handleCloseModal} />
                            </div>
                        </div>
                        )}
        </main>
    );
}

export default ReportClientWorkspace;