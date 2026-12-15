import { useDispatch, useSelector } from "react-redux";

import {
    Building2,
    MapPin,
    UserRound,
    LocateFixed,
    ArrowLeft,
    X
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { offices } from "@/data/offices";

import {
    clearSelectedOffice
} from "@/features/district/districtSlice";

import InformationItem from "./InformationItem";


const OfficeDetails = () => {

    const dispatch = useDispatch();

    const selectedOfficeId = useSelector(
        (state) => state.district.selectedOfficeId
    );

    const office = offices.find(
        (item) => item.id === selectedOfficeId
    );

    if (!office) return null;


    const badgeColors = {
        "District Office": "bg-blue-50 text-blue-700",
        "Regional Office": "bg-green-50 text-green-700",
        "PO": "bg-orange-50 text-orange-700"
    };


    return (
        <div className="rounded-lg border bg-white overflow-hidden">

            {/* Office Header */}

            <div className="flex items-start gap-3
                bg-slate-50 p-4 border-b">

                <div className="rounded-lg bg-teal-50 p-3">

                    <Building2 className="h-6 w-6 text-[#0D5C6C]" />

                </div>

                <div className="flex-1 min-w-0">

                    <h2 className="text-sm font-semibold
                        text-slate-800">

                        {office.name}

                    </h2>

                    <p className="text-xs text-slate-500 mt-1">
                        Office ID: {office.id}
                    </p>

                    <Badge
                        variant="outline"
                        className={`mt-2 text-[10px]
                            ${badgeColors[office.type] || ""}`}
                    >

                        {office.type}

                    </Badge>

                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close office details"
                    className="h-7 w-7"
                    onClick={() =>
                        dispatch(clearSelectedOffice())
                    }
                >

                    <X className="h-4 w-4" />

                </Button>

            </div>


            {/* Office Information */}

            <div className="grid grid-cols-1
                sm:grid-cols-2 gap-4 p-4">

                <InformationItem
                    icon={MapPin}
                    label="District"
                    value={office.district}
                />

                <InformationItem
                    icon={UserRound}
                    label="Officer in Charge"
                    value={office.officer}
                />

                <InformationItem
                    icon={Building2}
                    label="Office Address"
                    value={office.address}
                />

                <InformationItem
                    icon={LocateFixed}
                    label="Coordinates"
                    value={`${office.latitude}, ${office.longitude}`}
                />

            </div>


            {/* Footer */}

            <div className="border-t px-4 py-3">

                <Button
                    variant="outline"
                    size="sm"
                    className="text-xs text-[#0D5C6C]"
                    onClick={() =>
                        dispatch(clearSelectedOffice())
                    }
                >

                    <ArrowLeft className="h-3 w-3" />

                    Back to District

                </Button>

            </div>

        </div>
    );
};

export default OfficeDetails;