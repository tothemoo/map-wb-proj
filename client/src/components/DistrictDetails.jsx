import { useSelector } from "react-redux";

import {
    Map,
    MapPin,
    Building2,
    Landmark,
    Layers
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { districts } from "@/data/districts";
import { offices } from "@/data/offices";

import InformationItem from "./InformationItem";


const DistrictDetails = () => {

    const selectedDistrict = useSelector(
        (state) => state.district.selectedDistrict
    );


    // Empty state

    if (!selectedDistrict) {

        return (
            <div className="flex flex-col items-center
                justify-center text-center py-8 px-4
                rounded-lg border border-dashed bg-slate-50">

                <div className="rounded-full bg-slate-100 p-4">

                    <MapPin className="h-7 w-7 text-slate-400" />

                </div>

                <h3 className="text-sm font-semibold
                    text-slate-700 mt-3">

                    Explore West Bengal

                </h3>

                <p className="text-xs text-slate-500
                    max-w-[300px] mt-2">

                    Select a district on the map or an office
                    from the directory to view detailed information.

                </p>

            </div>
        );

    }


    const district = districts.find(
        (item) => item.name === selectedDistrict
    );


    const districtOffices = offices.filter(
        (office) => office.district === selectedDistrict
    );


    const statistics = [

        {
            label: "Total Offices",
            value: districtOffices.length,
            icon: Layers
        },

        {
            label: "District Offices",
            value: districtOffices.filter(
                (office) => office.type === "District Office"
            ).length,
            icon: Building2
        },

        {
            label: "Total POs",
            value: districtOffices.filter(
                (office) => office.type === "PO"
            ).length,
            icon: MapPin
        }

    ];


    return (
        <div className="rounded-lg border bg-white overflow-hidden">

            {/* District Header */}

            <div className="flex items-center gap-3
                bg-slate-50 border-b p-4">

                <div className="bg-teal-50 rounded-lg p-3">

                    <Map className="h-6 w-6 text-[#0D5C6C]" />

                </div>

                <div>

                    <h2 className="text-base font-semibold
                        text-slate-800">

                        {selectedDistrict}

                    </h2>

                    <p className="text-xs text-slate-500">

                        {district?.region || "West Bengal"}

                    </p>

                </div>

            </div>


            <div className="p-4 space-y-4">

                {/* District Statistics */}

                <div className="grid grid-cols-3 gap-2">

                    {statistics.map((stat) => {

                        const Icon = stat.icon;

                        return (

                            <div
                                key={stat.label}
                                className="rounded-md border
                                    bg-slate-50 p-3"
                            >

                                <Icon className="h-4 w-4
                                    text-[#0D5C6C] mb-2" />

                                <p className="text-xl font-bold
                                    text-slate-800">

                                    {stat.value}

                                </p>

                                <p className="text-[10px]
                                    text-slate-500">

                                    {stat.label}

                                </p>

                            </div>

                        );

                    })}

                </div>


                {district ? (

                    <>

                        <InformationItem
                            icon={Landmark}
                            label="District Headquarters"
                            value={district.headquarters}
                        />


                        {/* Industries */}

                        <div>

                            <h3 className="text-xs font-semibold
                                text-slate-700 mb-2">

                                Major Industries

                            </h3>

                            <div className="flex flex-wrap gap-2">

                                {district.industries?.map(
                                    (industry) => (

                                        <Badge
                                            key={industry}
                                            variant="outline"
                                            className="bg-slate-50
                                                text-slate-600"
                                        >

                                            {industry}

                                        </Badge>

                                    )
                                )}

                            </div>

                        </div>


                        {/* Attractions */}

                        <div>

                            <h3 className="text-xs font-semibold
                                text-slate-700 mb-2">

                                Major Attractions

                            </h3>

                            <div className="flex flex-wrap gap-2">

                                {district.attractions?.map(
                                    (attraction) => (

                                        <Badge
                                            key={attraction}
                                            variant="outline"
                                            className="bg-teal-50
                                                text-teal-700"
                                        >

                                            {attraction}

                                        </Badge>

                                    )
                                )}

                            </div>

                        </div>


                        {/* Description */}

                        <div className="border-t pt-3">

                            <h3 className="text-xs font-semibold
                                text-slate-700 mb-2">

                                About the District

                            </h3>

                            <p className="text-xs leading-relaxed
                                text-slate-600">

                                {district.description}

                            </p>

                        </div>

                    </>

                ) : (

                    <p className="text-xs text-slate-500">

                        Additional information for this district
                        is currently unavailable.

                    </p>

                )}

            </div>

        </div>
    );
};

export default DistrictDetails;