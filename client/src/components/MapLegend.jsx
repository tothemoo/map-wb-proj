const MapLegend = () => {

    const legends = [
        {
            label: "District Office",
            color: "bg-blue-600"
        },
        {
            label: "Regional Office",
            color: "bg-green-600"
        },
        {
            label: "PO",
            color: "bg-orange-600"
        },
        {
            label: "Selected Office",
            color: "bg-purple-600"
        }
    ];

    return (
        <div className="absolute bottom-7 left-3
            z-[1000] bg-white/95 rounded-md
            shadow-md border p-3">

            <h3 className="text-[10px] font-bold
                uppercase text-slate-700 mb-2">

                Map Legend

            </h3>

            <div className="space-y-2">

                {legends.map((legend) => (

                    <div
                        key={legend.label}
                        className="flex items-center gap-2"
                    >

                        <span
                            className={`h-2.5 w-2.5
                                rounded-full ${legend.color}`}
                        />

                        <span className="text-[11px] text-slate-600">

                            {legend.label}

                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default MapLegend;