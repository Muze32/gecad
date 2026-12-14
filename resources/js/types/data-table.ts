import type { ReactNode } from "react";

export interface ColumnDef<T> {
    key: string;
    header: string;
    sortBy?: string;
    headerClassName?: string;
    cellClassName?: string;
    cell: (row: T) => ReactNode;
}