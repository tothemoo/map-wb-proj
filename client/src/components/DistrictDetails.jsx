import { useSelector } from "react-redux";
import { MapPin } from "lucide-react";
import React from 'react'

const DistrictDetails = () => {

    const selectedDistrict = useSelector((state)=>state.district.selectedDistrict)

    if(!selectedDistrict){
        return(
            <p className="text-sm text-slate-500">No district selected</p>
        )
    }

  return (
    <div className="space-y-3">
        <div className="flex items-center gap-2">
            <MapPin className="text-blue-600"></MapPin>

            <h2 className="text-2xl font-bold">{selectedDistrict}</h2>
        </div>

        <p className="text-sm text-slate-500">State: West Bengal</p>

        <p className="text-sm">All information to be displayed here.</p>
    </div>
  )
}

export default DistrictDetails