import React from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'

import DistrictSelector from './DistrictSelector'

import { Search, RotateCcw } from 'lucide-react'

const FilterBar = ({
    searchQuery,
    setSearchQuery,
    officeType,
    setOfficeType,
    resultCount,
    onReset
}) => {

    const officeTypes = [
        { label: "All", value: "All" },
        { label: "District Offices", value: "District Office" },
        { label: "Regional Offices", value: "Regional Office" },
        { label: "POs", value: "PO" }
    ]
    return (
        <div className='rounded-lg shadow-sm mb-4 py-3'>
            <CardContent className="px-4 space-y-3">
                <div className='flex flex-wrap items-center gap-2'>
                    <div className='relative flex-1 min-w-[220px]'>
                        <Search className='absolute left-3 top-1/2-translate-y-1/2 h-4 w-4 text-slate-400'>
                        </Search>

                        <Input placeholder="Search by office name or district..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="p1-9 h-9 bg-slate-50" />

                    </div>

                    <div className='flex flex-wrap gap-1'>
                        {officeTypes.map((type) => (
                            <Button key={type.value} size='sm' variant={officeType === type.value ? "default" : "outline"} onClick={() => setOfficeType(type.value)}>{type.label}</Button>

                        ))}
                    </div>

                    <DistrictSelector />

                    <Button variant='outline' size='sm' onClick={onReset}>
                        <RotateCcw className='h-4 w-4'></RotateCcw> Reset
                    </Button>
                </div>
            </CardContent>
        </div>
    )
}

export default FilterBar