import { useSelector } from "react-redux";
import { MapPin } from "lucide-react";
import React from 'react'

const DistrictDetails = () => {

    const selectedDistrict = useSelector((state) => state.district.selectedDistrict)

    if (!selectedDistrict) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">

                <MapPin className="h-10 w-10 text-slate-400 mb-4" />

                <h3 className="font-medium text-slate-700">
                    No district selected
                </h3>

                <p className="text-sm text-slate-500 mt-2 max-w-[240px]">
                    Select a district from the map or dropdown
                    to explore its information and offices.
                </p>

            </div>
        );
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