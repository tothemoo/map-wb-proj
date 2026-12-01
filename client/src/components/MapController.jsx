import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { useSelector } from "react-redux";
import L from "leaflet";

const MapController = ({ districtBoundaries }) => {

    const map = useMap();

    const selectedDistrict = useSelector(
        (state) => state.district.selectedDistrict
    );

    useEffect(() => {

        if (!districtBoundaries) return;

        const selectedFeature = selectedDistrict
            ? districtBoundaries.features.find(
                (feature) =>
                    feature.properties.dtname === selectedDistrict
            )
            : districtBoundaries;

        if (!selectedFeature) return;

        const layer = L.geoJSON(selectedFeature);

        const bounds = layer.getBounds();

        if (bounds.isValid()) {

            map.flyToBounds(bounds, {
                padding: [10, 10],
                duration: 1.5,
                maxZoom: 12
            });

        }

    }, [selectedDistrict, districtBoundaries, map]);

    return null;
};

export default MapController;