import React from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'

const DistrictMap = () => {

    const position = [23.5, 87.8]
  return (
    <MapContainer
        center={position}
        zoom={7}
        scrollWheelZoom={true}
        className='h-[680px] w-full rounded-lg'
    >
        <TileLayer  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"/>
    </MapContainer>
  )
}

export default DistrictMap