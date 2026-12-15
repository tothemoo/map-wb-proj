const InformationItem = ({ icon: Icon, label, value }) => {

    return (
        <div className="flex items-start gap-3">

            <div className="bg-slate-100 rounded-md p-2">

                <Icon className="h-4 w-4 text-[#0D5C6C]" />

            </div>

            <div className="min-w-0">

                <p className="text-[11px] text-slate-500">
                    {label}
                </p>

                <p className="text-sm font-medium
                    text-slate-700 break-words">

                    {value ?? "Not available"}

                </p>

            </div>

        </div>
    );
};

export default InformationItem;