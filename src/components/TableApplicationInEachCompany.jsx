import Image from 'next/image';
import React from 'react';
import Link from 'next/link';

const TableApplicationInEachCompany = ({ application, searchTerm }) => {
    // Format date to DD/MM/YYYY
    const formatDate = (dateTimeStr) => {
        const date = new Date(dateTimeStr);
        const day = String(date.getUTCDate()).padStart(2, '0');
        const month = String(date.getUTCMonth() + 1).padStart(2, '0');
        const year = date.getUTCFullYear();
        return `${day}/${month}/${year}`;
    };

    // Ensure application and application.payload exist
    const filteredApps = application?.payload?.filter(app =>
        (app.firstName + ' ' + app.lastName).toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    return (
        <div className="2xl:h-[250px] overflow-auto rounded-t-btn no-scrollbar 2xl:my-[-20px]">
            {filteredApps.length > 0 ? (
                <table className='min-w-full'>
                    <thead className="border-2 rounded-t-btn border-primary border-opacity-25">
                        <tr className="bg-secondary">
                            <th scope="col" className="px-8 py-4 text-paragraph14_regular text-left">
                                ID
                            </th>
                            <th scope="col" className="px-8 py-4 text-paragraph14_regular text-left">
                                Title
                            </th>
                            <th scope="col" className="px-8 py-4 text-paragraph14_regular text-left">
                                Company Name
                            </th>
                            <th scope="col" className="px-8 py-4 text-paragraph14_regular text-left">
                                Application Name
                            </th>
                            <th scope="col" className="px-8 py-4 text-paragraph14_regular text-center">
                                Date
                            </th>
                        </tr>
                    </thead>
                    <tbody className="max-h- overflow-y-auto">
                        {filteredApps.map((app, index) => (
                            
                                <tr className="border-2 border-primary border-opacity-25">
                                    <td className="px-10 py-4 text-paragraph14_regular text-left">
                                    <Link href={`/application/${app.applyId}`} >{index + 1}</Link>
                                    </td>
                                    <td className="px-8 py-4 text-paragraph14_regular text-left">
                                    <Link href={`/application/${app.applyId}`} >{app.title?.length > 20 ? `${app.title.slice(0, 20)}...` : app.title}</Link>
                                        
                                    </td>
                                    <td className="px-8 py-4 text-paragraph14_regular text-left">
                                    <Link href={`/application/${app.applyId}`} > {app.companyName?.length > 20 ? `${app.companyName.slice(0, 20)}...` : app.companyName}</Link>
                                       
                                    </td>
                                    <td className="px-12 py-4 text-paragraph14_regular text-left">
                                        <Link href={`/application/${app.applyId}`} >{app.firstName} {app.lastName}</Link>
                                    </td>
                                    <td className="px-20 py-4 text-paragraph14_regular text-center">
                                        <Link href={`/application/${app.applyId}`} >{formatDate(app.createdAt)}</Link>
                                    </td>
                                </tr>
                            
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className='absolute p-[35px] px-[600px]'>
                    <Image
                        src={"/assets/images/No_data_found.png"}
                        alt="No Data Found"
                        width={150}
                        height={150}
                    />
                </div>
            )}
        </div>
    );
};

export default TableApplicationInEachCompany;
