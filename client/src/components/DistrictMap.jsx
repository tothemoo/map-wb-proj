import MapController from "@/components/MapController";
import OfficeMarkers from "@/components/OfficeMarkers";
import WestBengalMask from "@/components/WestBengalMask";
import { useEffect, useState } from "react";
import { GeoJSON, MapContainer, TileLayer } from "react-leaflet";
import { useDispatch, useSelector } from "react-redux";
import MapControls from "./MapControls";
import { setSelectedDistrict } from "@/features/district/districtSlice";
import useApiResponse from "@/hooks/useApiResponse";
import MapLegend from "./MapLegend";


const DistrictMap = () => {
  const dispatch = useDispatch();

  const selectedDistrict = useSelector(
    (state) => state.district.selectedDistrict,
  );

  const [hoveredDistrict, setHoveredDistrict] = useState(null);

  const { data, loading, error, apiResponse } = useApiResponse();

  useEffect(() => {
    apiResponse({
      url: "/maps/west-bengal.geojson",
    });
  }, []);

  const position = [24.5, 88.0];

  const getDistrictName = (feature) => {
    return feature.properties.dtname;
  };
  const handleDistrict = (feature, layer) => {
    const districtName = getDistrictName(feature);
    layer.bindTooltip(districtName, {
      sticky: true,
      direction: "top",
    });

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
  };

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
      attributionControl={false}
      zoomControl={false}
      zoom={7}
      minZoom={6}
      maxZoom={18}
      zoomSnap={0.25}
      zoomDelta={0.5}
      maxBoundsViscosity={1.0}
      scrollWheelZoom={true}
      className="h-full w-full rounded-md"
    >
      {error && (
        <div className="flex h-[400px] md:h-[500px] flex-col items-center justify-center gap-3">
          <p className="text-sm font-medium text-red-600">{error}</p>
        </div>
      )}
      {error == null && !loading ? (
        <>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            noWrap={true}
          />

          {data && (
            <>
              <WestBengalMask districtBoundaries={data} />

              <GeoJSON
                data={data}
                style={districtStyle}
                onEachFeature={handleDistrict}
              />

              <MapController districtBoundaries={data} />

              <OfficeMarkers />

              <MapControls districtBoundaries={data} />

              <MapLegend />
            </>
          )}
        </>
      ) : (
        <>
          <div className="flex h-[400px] md:h-[500px] flex-col items-center justify-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#0D5C6C]"></div>
            <p className="text-sm font-medium text-gray-600">Loading...</p>
          </div>
        </>
      )}
    </MapContainer>
  );
};

export default DistrictMap;
