import DistrictMap from "@/components/DistrictMap";
import DistrictSelector from "@/components/DistrictSelector";
import DistrictDetails from "@/components/DistrictDetails";
import OfficeDetails from "@/components/OfficeDets";

import { useSelector } from "react-redux";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

const App = () => {

    const selectedOfficeId = useSelector(
        (state) => state.district.selectedOfficeId
    );

    return (
        <div className="min-h-screen bg-slate-100">

            <main className="max-w-[1280px] mx-auto px-6 py-10">

                {/* Header */}

                <header className="mb-6">

                    <div className="flex items-center gap-2">

                        <MapPin className="text-blue-600" />

                        <h1 className="text-3xl font-bold">
                            Districts of Bengal
                        </h1>

                        <Badge>West Bengal</Badge>

                    </div>

                    <p className="mt-2 text-slate-500 text-sm">
                        Explore districts and locate offices
                        across West Bengal
                    </p>

                </header>

                {/* District Selector */}

                <div className="mb-5">
                    <DistrictSelector />
                </div>

                {/* Main Layout */}

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-stretch">

                    {/* Map Container */}

                    <Card className="lg:col-span-3 rounded-xl shadow-sm">

                        <CardHeader>

                            <CardTitle>
                                Interactive Map
                            </CardTitle>

                            <CardDescription>
                                Explore West Bengal
                            </CardDescription>

                        </CardHeader>

                        <CardContent>
                            <DistrictMap />
                        </CardContent>

                    </Card>

                    {/* Information Container */}

                    <Card className="lg:col-span-2 rounded-xl shadow-sm">

                        <CardHeader>

                            <CardTitle>
                                {selectedOfficeId
                                    ? "Office Information"
                                    : "District Information"}
                            </CardTitle>

                            <CardDescription>
                                {selectedOfficeId
                                    ? "Details of the selected office"
                                    : "Select a district to view its details"}
                            </CardDescription>

                        </CardHeader>

                        <CardContent>

                            {selectedOfficeId
                                ? <OfficeDetails />
                                : <DistrictDetails />}

                        </CardContent>

                    </Card>

                </div>

            </main>

        </div>
    );
};

export default App;