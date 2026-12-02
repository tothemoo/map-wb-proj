import { Marker, Tooltip } from "react-leaflet";
import { useDispatch, useSelector } from "react-redux";
import { offices } from "@/data/offices";
import { setSelectedOffice } from "@/features/district/districtSlice";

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

const selectedOfficeIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [35, 57],
    iconAnchor: [17, 57],
    tooltipAnchor: [0, -50],
    shadowSize: [41, 41],
    className: "selected-office-marker"
});

const OfficeMarkers = () => {

    const dispatch = useDispatch();

    const selectedDistrict = useSelector(
        (state) => state.district.selectedDistrict
    );

    const selectedOfficeId = useSelector(
        (state) => state.district.selectedOfficeId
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

                    icon={
                        selectedOfficeId === office.id
                            ? selectedOfficeIcon
                            : officeIcon
                    }

                    zIndexOffset={
                        selectedOfficeId === office.id
                            ? 1000
                            : 0
                    }

                    eventHandlers={{
                        click: () => {
                            dispatch(setSelectedOffice(office.id));
                        }
                    }}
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