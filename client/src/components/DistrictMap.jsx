import { useState, useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import { useDispatch, useSelector } from "react-redux";
import FitMapBounds from "@/components/FitMapBounds";

import { setSelectedDistrict } from "@/features/district/districtSlice";

const DistrictMap = () => {

    const dispatch = useDispatch();

    const selectedDistrict = useSelector((state)=>state.district.selectedDistrict)

    const [districtBoundaries, setDistrictBoundaries] = useState(null);
    const [hoveredDistrict, setHoveredDistrict] = useState(null);


    const position = [24.5, 88.0];
    useEffect(() => {
        const fetchBoundaries = async () => {
            try {
                const response = await fetch(
                    "/maps/west-bengal.geojson"
                );

                if (!response.ok) {
                    throw new Error("Unable to load boundaries");
                }

                const data = await response.json();

                setDistrictBoundaries(data);
                console.log("District properties:",data.features[0].properties);

            } catch (error) {
                console.error(error);
            }

        };

        fetchBoundaries();

    }, []);

    const getDistrictName = (feature)=>{
        return feature.properties.dtname;
    }

    const handleDistrict=(feature, layer)=>{
        const districtName = getDistrictName(feature);
        layer.bindTooltip(districtName,{
            sticky:true,
            direction:"top"
        })

         layer.on({
        click: () => {
            dispatch(setSelectedDistrict(districtName));
        },
        mouseover: () => {
            setHoveredDistrict(districtName);
        },
        mouseout: () => {
            setHoveredDistrict(null);
        },

    });
    }

    const districtStyle = (feature) => {

    const districtName = getDistrictName(feature);

    const isSelected = selectedDistrict === districtName;

    return {
        color: isSelected ? "#000000" : "#000000",
        weight: isSelected ? 3 : 1.5,
        fillColor: isSelected ? "#f5a9ef" : "#7550e5",
        fillOpacity: isSelected ? 0.7 : 0.3,
    };

};

    return (
        <MapContainer
            center={position}
            zoom={7}
            scrollWheelZoom={true}
            className="h-[600px] w-full rounded-lg"
        >

            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {districtBoundaries && (
                <>
                    <GeoJSON data={districtBoundaries} style={districtStyle} onEachFeature={handleDistrict}/>
                    <FitMapBounds data={districtBoundaries} />
                </>
                
            )}

        </MapContainer>
    );
};

export default DistrictMap;