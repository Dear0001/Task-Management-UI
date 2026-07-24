 'use client'
 import React, { useState } from 'react'

 function SearchCompany({companyData}) {

        console.log(companyData,' data')
        const [searchTerm, setSearchTerm] = useState('');
        const [filteredData, setFilteredData] = useState(companyData.payload);
        const handleSearchChange = (e) => {
                const term = e.target.value;
                setSearchTerm(term);
                filterData(term);
        };
        const filterData = (term) => {
                let filtered = companyData.payload;
        
                if (term) {
                    filtered = filtered.filter((item) =>
                        item.companyName.toLowerCase().includes(term.toLowerCase())
                    );
                }
        
                setFilteredData(filtered);
            };
        
        const clearFilters = () => {
        setSearchTerm(''); 
        };

   return (
        <div className="relative 2xl:left-[208px]">
                <input value={searchTerm} 
                onChange={handleSearchChange} 
                type="text" 
                placeholder="Search company" 
                className="pl-[49px] border border-primary border-opacity-30 2xl:w-[380px] lg:w-[300px] py-3 rounded-radius text-paragraph16_regular" />
                <img className='bottom-9 relative pl-[16px]' src="../assets/images/Search.svg" alt="Search" />
        </div>
   )
 }
 
 export default SearchCompany
 