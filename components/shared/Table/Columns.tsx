import { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "./data-table-column-header";


export const EVColumns: ColumnDef<VehicleT>[] = [
 
  {
    accessorKey: "County",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Country" />
    ),
    cell: ({ row }) => (
      <div className="text-left ">{row.getValue("County")}</div>
    ),
  },
  {
    accessorKey: "City",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="City" />
    ),
    cell: ({ row }) => (
      <div className="text-left">{row.getValue("City")}</div>
    ),
  },
  {
    accessorKey: "ModelYear",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ModelYear" />
    ),
    cell: ({ row }) => (
      <div className="text-left">{row.getValue("ModelYear")}</div>
    ),
  },

  {
    accessorKey: "Make",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Company" />
    ),
    cell: ({ row }) => (
      <div className="text-left">{row.getValue("Make")}</div>
    ),
  },
  {
    accessorKey: "Model",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Model" />
    ),
    cell: ({ row }) => (
      <div className="text-left">{row.getValue("Model")}</div>
    ),
  },
  {
    accessorKey: "ElectricVehicleType",
    header: "ElectricVehicleType",
  },
  {
    accessorKey: "ElectricRange",
    header: "ElectricRange",
  },
  {
    accessorKey: "DOLVehicleID",
    header: "DOLVehicleID",
  },
  {
    accessorKey: "VehicleLocation",
    header: "VehicleLocation",
  },
/*   {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  }, */
];
