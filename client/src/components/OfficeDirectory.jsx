import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    setSelectedDistrict,
    setSelectedOffice
} from "@/features/district/districtSlice";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { MapPin } from "lucide-react";

import TablePagination from "./TablePagination";


const OfficeDirectory = ({ offices }) => {

    const dispatch = useDispatch();

    const selectedOfficeId = useSelector(
        (state) => state.district.selectedOfficeId
    );

    const [page, setPage] = useState(1);

    const [pageSize, setPageSize] = useState(5);


    // Pagination logic

    const totalRecords = offices.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalRecords / pageSize)
    );

    const currentPage = Math.min(page, totalPages);

    const startIndex = (currentPage - 1) * pageSize;

    const paginatedOffices = offices.slice(
        startIndex,
        startIndex + pageSize
    );


    const handlePageSizeChange = (value) => {

        setPageSize(Number(value));

        setPage(1);

    };


    const handleViewOnMap = (office) => {

        dispatch(setSelectedDistrict(office.district));

        dispatch(setSelectedOffice(office.id));

    };


    const getBadgeColor = (type) => {

        switch (type) {

            case "District Office":
                return "bg-blue-50 text-blue-700 border-blue-200";

            case "Regional Office":
                return "bg-green-50 text-green-700 border-green-200";

            case "PO":
                return "bg-orange-50 text-orange-700 border-orange-200";

            default:
                return "bg-slate-50 text-slate-700";

        }

    };


    return (
        <div className="space-y-3">

            {/* Table toolbar */}

            <div className="flex flex-wrap items-center
                justify-between gap-2">

                <p className="text-xs text-slate-500">
                    Total records: {totalRecords}
                </p>

                <div className="flex items-center gap-2">

                    <span className="text-xs text-slate-500">
                        Show
                    </span>

                    <Select
                        value={String(pageSize)}
                        onValueChange={handlePageSizeChange}
                    >

                        <SelectTrigger
                            aria-label="Records per page"
                            className="h-8 w-[70px] text-xs"
                        >
                            <SelectValue />
                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="5">5</SelectItem>

                            <SelectItem value="10">10</SelectItem>

                            <SelectItem value="25">25</SelectItem>

                            <SelectItem value="50">50</SelectItem>

                        </SelectContent>

                    </Select>

                    <span className="text-xs text-slate-500">
                        entries
                    </span>

                </div>

            </div>


            {/* Office table */}

            <div className="rounded-md border overflow-hidden">

                <Table>

                    <TableHeader className="sticky top-0 z-10 bg-[#0D5C6C]">

                        <TableRow className="hover:bg-[#0D5C6C]">

                            <TableHead className="text-white text-xs">
                                Sl.
                            </TableHead>

                            <TableHead className="text-white text-xs">
                                Office Name
                            </TableHead>

                            <TableHead className="text-white text-xs">
                                District
                            </TableHead>

                            <TableHead className="text-white text-xs">
                                Type
                            </TableHead>

                            <TableHead className="text-white text-xs text-center">
                                Action
                            </TableHead>

                        </TableRow>

                    </TableHeader>

                    <TableBody>

                        {paginatedOffices.length === 0 ? (

                            <TableRow>

                                <TableCell
                                    colSpan={5}
                                    className="text-center py-12 text-slate-500"
                                >
                                    No matching offices found.
                                </TableCell>

                            </TableRow>

                        ) : (

                            paginatedOffices.map((office, index) => {

                                const isSelected =
                                    selectedOfficeId === office.id;

                                return (

                                    <TableRow
                                        key={office.id}
                                        className={
                                            isSelected
                                                ? "bg-teal-50 hover:bg-teal-100"
                                                : "even:bg-slate-50 hover:bg-slate-100"
                                        }
                                    >

                                        <TableCell className="text-xs">
                                            {startIndex + index + 1}
                                        </TableCell>

                                        <TableCell className="text-xs
                                            font-medium whitespace-normal">

                                            {office.name}

                                        </TableCell>

                                        <TableCell className="text-xs">

                                            {office.district}

                                        </TableCell>

                                        <TableCell>

                                            <Badge
                                                variant="outline"
                                                className={`text-[10px]
                                                    ${getBadgeColor(office.type)}`}
                                            >

                                                {office.type}

                                            </Badge>

                                        </TableCell>

                                        <TableCell className="text-center">

                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-7 text-xs
                                                    text-[#0D5C6C]"
                                                onClick={() =>
                                                    handleViewOnMap(office)
                                                }
                                            >

                                                <MapPin className="h-3 w-3" />

                                                View

                                            </Button>

                                        </TableCell>

                                    </TableRow>

                                );

                            })

                        )}

                    </TableBody>

                </Table>

            </div>


            {/* Pagination */}

            <TablePagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalRecords={totalRecords}
                pageSize={pageSize}
                onPageChange={setPage}
            />

        </div>
    );
};

export default OfficeDirectory;