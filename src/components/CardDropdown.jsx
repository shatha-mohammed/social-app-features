import React from 'react'
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";

export default function CardDropdown({onOpen, setisInUpdateMode}) {
  return (
   <Dropdown>
      <DropdownTrigger>
         <svg className="w-16 rotate-90 outline-none cursor-pointer " xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" strokeWidth="1.5">
          <circle cx="5" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="12" r="2" />
        </svg>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem onPress={() => setisInUpdateMode(true)} key="edit">Edit</DropdownItem>
        <DropdownItem onPress={onOpen} key="delete" className="text-danger" color="danger">
          Delete
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
       
  )
}
