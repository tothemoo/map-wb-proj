import React from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Map, Layers, Building2, MapPin } from "lucide-react"

import { districts } from "@/data/districts";
import { offices } from "@/data/offices";

const StatisticsCards = () => {

    const totalDistricts = districts.length;
    const totalOffices = offices.length;
    const districtOfficeCount = offices.filter((office) => office.type === "District Office").length;
    const poCount = offices.filter((office) => office.type === "PO").length


    const statistics = [
        {
            id: 1,
            label: "Total Districts",
            value: totalDistricts,
            description: "Available districts",
            icon: Map,
            color: "text-teal-700 bg-teal-50"
        },
        {
            id: 2,
            label: "Total Offices",
            value: totalOffices,
            description: "Available Offices",
            icon: Layers,
            color: "text-blue-700 bg-blue-50"
        },
        {
            id: 3,
            label: "District Offices",
            value: districtOfficeCount,
            description: "District Offices",
            icon: Building2,
            color: "text-green-700 bg-green-50"
        },
        {
            id: 4,
            label: "Total POs",
            value: poCount,
            description: "PO locations",
            icon: MapPin,
            color: "text-orange-700 bg-orange-50"
        }

    ]
    return (
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4'>
            {statistics.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card key={stat.id} className="rounded-lg shadow-sm py-0 transition-all hover:shadow-md">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">

                                <p className="text-xs font-semibold uppercase text-slate-500">
                                    {stat.label}
                                </p>

                                <div className={`p-2 rounded-md ${stat.color}`}>
                                    <Icon className="h-4 w-4" />
                                </div>

                            </div>

                            <div className="flex flex-wrap items-baseline gap-2 mt-2">

                                <h2 className="text-2xl font-bold text-slate-900">
                                    {stat.value}
                                </h2>

                                <span className="text-xs text-slate-500">
                                    {stat.description}
                                </span>

                            </div>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    )
}

export default StatisticsCards