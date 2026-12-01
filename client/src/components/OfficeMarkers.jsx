import { Marker, Tooltip } from "react-leaflet";
import { useSelector } from "react-redux";
import { offices } from "@/data/offices";
import L from "leaflet";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const officeIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    tooltipAnchor: [0, -35],
    shadowSize: [41, 41]
});

const OfficeMarkers = () => {

    const selectedDistrict = useSelector(
        (state) => state.district.selectedDistrict
    );

    const districtOffices = offices.filter(
        (office) => office.district === selectedDistrict
    );

    return (
        <>
            {districtOffices.map((office) => (

                <Marker
                    key={office.id}
                    position={[
                        office.latitude,
                        office.longitude
                    ]}
                    icon={officeIcon}
                >
                    <Tooltip>
                        {office.name}
                    </Tooltip>
                </Marker>

            ))}
        </>
    );
};

export default OfficeMarkers;