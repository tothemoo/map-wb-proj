import { useDispatch, useSelector } from "react-redux";
import { offices } from "@/data/offices";
import { clearSelectedOffice } from "@/features/district/districtSlice";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
    Building2,
    MapPin,
    User,
    ArrowLeft
} from "lucide-react";

const OfficeDetails = () => {

    const dispatch = useDispatch();

    const selectedOfficeId = useSelector(
        (state) => state.district.selectedOfficeId
    );

    const selectedOffice = offices.find(
        (office) => office.id === selectedOfficeId
    );

    if (!selectedOffice) {
        return null;
    }

    return (
        <div className="space-y-5">

            <Button
                variant="outline"
                onClick={() => dispatch(clearSelectedOffice())}
            >
                <ArrowLeft className="h-4 w-4" />
                Back to District
            </Button>

            <div className="flex items-center gap-3">
                <Building2 className="text-purple-600 h-7 w-7" />

                <h2 className="text-xl font-bold">
                    {selectedOffice.name}
                </h2>
            </div>

            <Badge>
                {selectedOffice.type}
            </Badge>

            <Separator />

            <div>
                <p className="text-sm text-slate-500">
                    Office ID
                </p>

                <p className="font-medium">
                    {selectedOffice.id}
                </p>
            </div>

            <div>
                <p className="text-sm text-slate-500">
                    District
                </p>

                <p className="font-medium">
                    {selectedOffice.district}
                </p>
            </div>

            <Separator />

            <div className="flex items-start gap-3">

                <MapPin className="h-5 w-5 text-purple-600" />

                <div>
                    <p className="text-sm text-slate-500">
                        Address
                    </p>

                    <p>{selectedOffice.address}</p>
                </div>

            </div>

            <div className="flex items-start gap-3">

                <User className="h-5 w-5 text-purple-600" />

                <div>
                    <p className="text-sm text-slate-500">
                        Officer in Charge
                    </p>

                    <p>{selectedOffice.officer}</p>
                </div>

            </div>

            <Separator />

            <div>
                <p className="text-sm text-slate-500">
                    Geographical Coordinates
                </p>

                <p className="text-sm">
                    Latitude: {selectedOffice.latitude}
                </p>

                <p className="text-sm">
                    Longitude: {selectedOffice.longitude}
                </p>
            </div>

        </div>
    );
};

export default OfficeDetails;