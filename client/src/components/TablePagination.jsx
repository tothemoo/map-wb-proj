import { Button } from "@/components/ui/button";

import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight
} from "lucide-react";

const TablePagination = ({
    currentPage,
    totalPages,
    totalRecords,
    pageSize,
    onPageChange
}) => {

    const startRecord =
        totalRecords === 0
            ? 0
            : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(
        currentPage * pageSize,
        totalRecords
    );

    return (
        <div className="flex flex-wrap items-center
            justify-between gap-3 py-3">

            <p className="text-xs text-slate-500">
                Showing {startRecord} to {endRecord} of{" "}
                {totalRecords} entries
            </p>

            <div className="flex items-center gap-1">

                <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="First page"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(1)}
                >
                    <ChevronsLeft className="h-4 w-4" />
                </Button>

                <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() =>
                        onPageChange(currentPage - 1)
                    }
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>

                <span className="px-3 text-xs font-medium">
                    {currentPage} / {totalPages}
                </span>

                <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="Next page"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                        onPageChange(currentPage + 1)
                    }
                >
                    <ChevronRight className="h-4 w-4" />
                </Button>

                <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="Last page"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                        onPageChange(totalPages)
                    }
                >
                    <ChevronsRight className="h-4 w-4" />
                </Button>

            </div>

        </div>
    );
};

export default TablePagination;