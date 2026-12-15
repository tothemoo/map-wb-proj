import React from 'react'
import { useState } from 'react'
import { setSelectedDistrict, clearSelectedDistrict } from '@/features/district/districtSlice'
import { Button } from "@/components/ui/button"
import { useDispatch, useSelector } from 'react-redux'

import { districts } from '@/data/districts';
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover";

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList
} from "@/components/ui/command";

import {
    Check,
    ChevronsUpDown,
    RotateCcw
} from "lucide-react";


const DistrictSelector = () => {

    const [open, setOpen] = useState(false)

    const dispatch = useDispatch();
    const selectedDistricts = useSelector((state) => state.district.selectedDistrict)
    const handleSelect = (districtName) => {
        dispatch(setSelectedDistrict(districtName))
        setOpen(false)
    }

    return (
        <div className='flex flex-wrap gap-2 item-center'>

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant='outline' role='combobox' aria-expanded={open} className="w-[250px] justify-between">
                        {selectedDistricts || "Select a District..."}
                        <ChevronsUpDown className="h-4 w-4 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[250px] p-0">
                    <Command>
                        <CommandInput placeholder="Search district" />
                        <CommandList>
                            <CommandEmpty>No districts found.</CommandEmpty>
                        </CommandList>

                        <CommandGroup>
                            <CommandItem
                                value="All Districts"
                                onSelect={() => handleSelect(null)}
                            >
                                All Districts
                            </CommandItem>
                            {districts.map((districts) => {
                                return (
                                    <CommandItem
                                        key={districts.name}
                                        value={districts.name}
                                        onSelect={() => handleSelect(districts.name)}
                                    >
                                        {districts.name}
                                    </CommandItem>
                                )

                            })}
                        </CommandGroup>
                    </Command>
                </PopoverContent>

            </Popover>



            {/* <Button variant='destructive' 
        onClick={()=>dispatch(clearSelectedDistrict())}>Reset</Button> */}

        </div>
    )
}

export default DistrictSelector