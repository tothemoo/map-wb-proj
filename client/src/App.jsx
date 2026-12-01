import DistrictMap from "@/components/DistrictMap";

import DistrictSelector from "./components/DistrictSelector";
import { useSelector } from "react-redux";
import OfficeDets from "@/components/OfficeDets";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import DistrictDetails from "./components/DistrictDetails";

const App = () => {
    const selectedOfficeId = useSelector(
    (state) => state.district.selectedOfficeId
);
    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <header className="mb-6">

                <div className="flex items-center gap-2">

                    <MapPin className="text-blue-600" />

                    <h1 className="text-3xl font-bold">
                        Districts of Bengal
                    </h1>

                    <Badge>West Bengal</Badge>

                </div>

                <p className="mt-2 text-slate-500">
                    Hover over the districts of Bengal
                </p>

            </header>
          
            <div className="mb-6">
              <DistrictSelector/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <Card className="lg:col-span-2">

                    <CardHeader>
                        <CardTitle>Interactive Map</CardTitle>

                        <CardDescription>
                            Explore West Bengal
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <DistrictMap />
                    </CardContent>

                </Card>

                <Card>

    <CardHeader>

        <CardTitle>
            {
                selectedOfficeId
                    ? "Office Information"
                    : "District Information"
            }
        </CardTitle>

        <CardDescription>
            {
                selectedOfficeId
                    ? "Details of the selected office"
                    : "Select a district to view its details"
            }
        </CardDescription>

    </CardHeader>

    <CardContent>

        {
            selectedOfficeId
                ? <OfficeDets />
                : <DistrictDetails />
        }

    </CardContent>

</Card>

            </div>

        </div>
    );
};

export default App;