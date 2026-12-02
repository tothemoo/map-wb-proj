import { useMemo } from "react";
import { GeoJSON } from "react-leaflet";
import * as turf from "@turf/turf";

const WestBengalMask = ({ districtBoundaries }) => {

    const mask = useMemo(() => {

        if (!districtBoundaries) return null;

        const westBengal = turf.union(districtBoundaries);

        if (!westBengal) return null;

        const outerPolygon = turf.bboxPolygon([
            -180, -85, 180, 85
        ]);

        const maskedArea = turf.difference(
            turf.featureCollection([
                outerPolygon,
                westBengal
            ])
        );

        return maskedArea;

    }, [districtBoundaries]);

    if (!mask) return null;

    return (
        <GeoJSON
            data={mask}
            interactive={false}
            style={{
                color: "transparent",
                weight: 0,
                fillColor: "#f1f5f9",
                fillOpacity: 1
            }}
        />
    );
};

export default WestBengalMask;