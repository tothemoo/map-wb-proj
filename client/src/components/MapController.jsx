import { useEffect } from "react";

import { useMap } from "react-leaflet";

import { useSelector } from "react-redux";

import L from "leaflet";

import { offices } from "@/data/offices";

const MapController = ({ districtBoundaries }) => {

    const map = useMap();

    const { selectedDistrict, selectedOfficeId } =
        useSelector((state) => state.district);


    useEffect(() => {

        if (!districtBoundaries) return;

        const stateBounds = L.geoJSON(
            districtBoundaries
        ).getBounds();

        map.setMaxBounds(stateBounds.pad(0.1));

    }, [map, districtBoundaries]);


    useEffect(() => {

        if (!districtBoundaries) return;

        // Priority 1: Selected office

        if (selectedOfficeId) {

            const selectedOffice = offices.find(
                (office) => office.id === selectedOfficeId
            );

            if (selectedOffice) {

                map.stop();

                map.flyTo(
                    [
                        selectedOffice.latitude,
                        selectedOffice.longitude
                    ],
                    13,
                    {
                        duration: 1.2
                    }
                );

                return;

            }

        }


        // Priority 2: Selected district

        if (selectedDistrict) {

            const district = districtBoundaries.features.find(
                (feature) =>
                    feature.properties.dtname === selectedDistrict
            );

            if (district) {

                const bounds = L.geoJSON(
                    district
                ).getBounds();

                map.stop();

                map.flyToBounds(bounds, {
                    padding: [15, 15],
                    duration: 1.2
                });

                return;

            }

        }


        // Priority 3: Entire West Bengal

        const bounds = L.geoJSON(
            districtBoundaries
        ).getBounds();

        map.stop();

        map.flyToBounds(bounds, {
            padding: [10, 10],
            duration: 1
        });

    }, [
        map,
        districtBoundaries,
        selectedDistrict,
        selectedOfficeId
    ]);

    return null;
};

export default MapController;