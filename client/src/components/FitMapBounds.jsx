import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

const FitMapBounds = ({ data }) => {

    const map = useMap();

    useEffect(() => {

        if (!data) return;

        const geoJsonLayer = L.geoJSON(data);

        const bounds = geoJsonLayer.getBounds();

        if (bounds.isValid()) {
            map.fitBounds(bounds, {
                padding: [10, 10],
            });
        }

    }, [data, map]);

    return null;
};

export default FitMapBounds;