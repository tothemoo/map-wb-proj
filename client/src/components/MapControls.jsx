import { useMap } from "react-leaflet";
import { useDispatch } from "react-redux";
import { useEffect, useRef } from "react";

import L from "leaflet";

import { Plus, Minus, House } from "lucide-react";

import {
    clearSelectedDistrict
} from "@/features/district/districtSlice";

const MapControls = ({ districtBoundaries }) => {

    const map = useMap();

    const dispatch = useDispatch();

    const controlsRef = useRef(null);

    useEffect(() => {

        if (controlsRef.current) {

            L.DomEvent.disableClickPropagation(
                controlsRef.current
            );

            L.DomEvent.disableScrollPropagation(
                controlsRef.current
            );

        }

    }, []);

    const handleReset = () => {

        dispatch(clearSelectedDistrict());

        if (districtBoundaries) {

            const bounds = L.geoJSON(
                districtBoundaries
            ).getBounds();

            map.flyToBounds(bounds, {
                padding: [10, 10],
                duration: 1
            });

        }

    };

    return (
        <div
            ref={controlsRef}
            className="absolute top-3 right-3 z-[1000]
                flex flex-col gap-2"
        >

            <div className="flex flex-col bg-white
                rounded-md shadow-md border overflow-hidden">

                <button
                    type="button"
                    title="Zoom In"
                    aria-label="Zoom In"
                    onClick={() => map.zoomIn()}
                    className="p-2 hover:bg-slate-100
                        border-b cursor-pointer"
                >
                    <Plus className="h-5 w-5 text-slate-700" />
                </button>

                <button
                    type="button"
                    title="Zoom Out"
                    aria-label="Zoom Out"
                    onClick={() => map.zoomOut()}
                    className="p-2 hover:bg-slate-100 cursor-pointer"
                >
                    <Minus className="h-5 w-5 text-slate-700" />
                </button>

            </div>

            <button
                type="button"
                title="Reset Map View"
                aria-label="Reset Map View"
                onClick={handleReset}
                className="bg-white p-2 rounded-md
                    shadow-md border hover:bg-slate-100
                    cursor-pointer"
            >
                <House className="h-5 w-5 text-slate-700" />
            </button>

        </div>
    );
};

export default MapControls;