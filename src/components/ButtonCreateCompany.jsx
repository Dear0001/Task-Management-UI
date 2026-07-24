'use client'
import React from 'react'

const ButtonCreateCompany = () => {
  return (
    <>
       <button className="py-3 px-6 rounded-radius font-medium text-paragraph14_medium text-white bg-primary hover:bg-primary" onClick={() => document.getElementById('my_modal_1').showModal()}>Create</button>
    </>
  )
}

export default ButtonCreateCompany
