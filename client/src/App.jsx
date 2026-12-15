import DistrictMap from "@/components/DistrictMap";
import DistrictSelector from "@/components/DistrictSelector";
import DistrictDetails from "@/components/DistrictDetails";
import OfficeDetails from "./components/OfficeDets";
import PageHeader from "@/components/PageHeader";
import StatisticsCards from "./components/StatisticsCards";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import FilterBar from "@/components/FilterBar";
import OfficeDirectory from "@/components/OfficeDirectory";
import { offices } from "@/data/offices";
import { clearSelectedDistrict } from "@/features/district/districtSlice";


import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";

const App = () => {

  const selectedOfficeId = useSelector(
    (state) => state.district.selectedOfficeId
  );

  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = useState("");

  const [officeType, setOfficeType] = useState("All");

  const selectedDistrict = useSelector(
    (state) => state.district.selectedDistrict
  );

  const filteredOffices = offices.filter((office) => {

    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      office.name.toLowerCase().includes(query) ||
      office.district.toLowerCase().includes(query);

    const matchesType =
      officeType === "All" ||
      office.type === officeType;

    const matchesDistrict =
      !selectedDistrict ||
      office.district === selectedDistrict;

    return (
      matchesSearch &&
      matchesType &&
      matchesDistrict
    );

  });

  const handleReset = () => {

    setSearchQuery("");

    setOfficeType("All");

    dispatch(clearSelectedDistrict());

  };

  return (
    <div className="min-h-screen bg-white">

      <main className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">

        <PageHeader />



        {/* Filter Section */}

        <Card className="rounded-lg shadow-sm mb-4 py-3">

          <CardContent>
            <FilterBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              officeType={officeType}
              setOfficeType={setOfficeType}
              resultCount={filteredOffices.length}
              onReset={handleReset}
            />
          </CardContent>

        </Card>

        <StatisticsCards />

        {/* Main Content */}

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 items-stretch">

          {/* Left Panel */}

          <Card className="min-w-0 lg:h-[560px] rounded-lgshadow-sm gap-3 py-0 overflow-hidden">

            <CardHeader className="bg-slate-50 border-b px-4 py-3">

              <CardTitle className="text-sm font-semibold">
                District & Office Directory
              </CardTitle>

              <CardDescription className="text-xs">
                Select an office to view its geographical location
              </CardDescription>

            </CardHeader>

            <CardContent className="flex-1 min-h-0
    overflow-y-auto px-3 pb-3">

              <OfficeDirectory
                key={JSON.stringify([
                  searchQuery,
                  officeType,
                  selectedDistrict
                ])}
                offices={filteredOffices}
              />

              <div className="border-t mt-4 pt-4">

                {selectedOfficeId
                  ? <OfficeDetails />
                  : <DistrictDetails />
                }

              </div>

            </CardContent>

          </Card>

          {/* Right Panel */}

          <Card className="min-w-0 h-[560px] rounded-lg shadow-sm gap-3 py-0 overflow-hidden">

            <CardHeader className="bg-slate-50 border-b px-4 py-3">

              <CardTitle className="text-sm font-semibold">
                West Bengal Geographical Map
              </CardTitle>

              <CardDescription className="text-xs">
                Zoom, pan or select a district to explore offices
              </CardDescription>

            </CardHeader>

            <CardContent className="flex-1 min-h-0 px-3 pb-3">

              <DistrictMap />

            </CardContent>

          </Card>

        </div>

      </main>

    </div>
  );
};

export default App;