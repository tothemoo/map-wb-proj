import { Marker, Tooltip } from "react-leaflet";

import { useDispatch, useSelector } from "react-redux";

import L from "leaflet";

import { offices } from "@/data/offices";

import {
    setSelectedOffice
} from "@/features/district/districtSlice";


const createOfficeIcon = (type, isSelected) => {

    const colors = {
        "District Office": "#2563eb",
        "Regional Office": "#16a34a",
        "PO": "#ea580c"
    };

    const color = isSelected
        ? "#9333ea"
        : colors[type] || "#64748b";

    const size = isSelected ? 40 : 30;

    return L.divIcon({

        className: "custom-office-marker",

        html: `
            <svg
                width="${size}"
                height="${size * 1.3}"
                viewBox="0 0 30 40"
                xmlns="http://www.w3.org/2000/svg"
            >

                <path
                    d="M15 39
                       C12 32 1 22 1 15
                       A14 14 0 0 1 29 15
                       C29 22 18 32 15 39Z"
                    fill="${color}"
                    stroke="white"
                    stroke-width="2"
                />

                <circle
                    cx="15"
                    cy="14"
                    r="5"
                    fill="white"
                />

            </svg>
        `,

        iconSize: [size, size * 1.3],

        iconAnchor: [size / 2, size * 1.3],

        tooltipAnchor: [0, -(size * 1.3)]

    });

};


const OfficeMarkers = () => {

    const dispatch = useDispatch();

    const { selectedDistrict, selectedOfficeId } =
        useSelector((state) => state.district);

    const districtOffices = offices.filter(
        (office) => office.district === selectedDistrict
    );

    return (
        <>
            {districtOffices.map((office) => {

                const isSelected =
                    selectedOfficeId === office.id;

                return (

                    <Marker
                        key={office.id}

                        position={[
                            office.latitude,
                            office.longitude
                        ]}

                        icon={createOfficeIcon(
                            office.type,
                            isSelected
                        )}

                        zIndexOffset={isSelected ? 1000 : 0}

                        eventHandlers={{
                            click: () =>
                                dispatch(
                                    setSelectedOffice(office.id)
                                )
                        }}
                    >

                        <Tooltip direction="top">

                            <div className="space-y-1">

                                <p className="font-semibold">
                                    {office.name}
                                </p>

                                <p className="text-xs">
                                    {office.type}
                                </p>

                            </div>

                        </Tooltip>

                    </Marker>

                );

            })}
        </>
    );
};

export default OfficeMarkers;