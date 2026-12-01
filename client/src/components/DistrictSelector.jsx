import React from 'react'
import { setSelectedDistrict, clearSelectedDistrict } from '@/features/district/districtSlice'
import {Button} from "@/components/ui/button"
import { useDispatch, useSelector } from 'react-redux'


const DistrictSelector = () => {

    const dispatch = useDispatch();
    const selectedDistricts = useSelector((state)=>state.district.selectedDistricts)

    const districts=["Kolkata","Howrah","Darjeeling","Bankura"]

  return (
    <div className='flex flex-wrap gap-2'>
        
        {districts.map((districts)=>{
            return(
                    <Button key={districts} 
                    variant={selectedDistricts === districts?"default":"outline"} 
                    onClick={()=>dispatch(setSelectedDistrict(districts))}>{districts}</Button>
            )
           
        })}

        <Button variant='destructive' 
        onClick={()=>dispatch(clearSelectedDistrict())}>Reset</Button>
        
    </div>
  )
}

export default DistrictSelector