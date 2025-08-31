import { Button } from "@/components/ui/button"
import { Cross2Icon } from "@radix-ui/react-icons"
import { Table } from "@tanstack/react-table"
import { DataTableViewOptions } from "./data-table-view-options"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dispatch, SetStateAction } from "react"
import { IoMdClose } from "react-icons/io"


interface DataTableToolbarProps<TData> {
  table: Table<TData>,
  filteredVehicles: any,
  filters: {
    year: string;
    make: string;
    vehicleType: string;
    country: string;
  },
  setFilters: Dispatch<SetStateAction<{
    year: string;
    make: string;
    vehicleType: string;
    country: string;
  }>>
}

export function DataTableToolbar<TData>({
  table, setFilters, filters, filteredVehicles
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2 flex-wrap">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          {/* Year Filter */}
          <Select value={filters.year} onValueChange={(year) => setFilters((pre) => ({ ...pre, year }))}>
            <SelectTrigger className="w-[180px] bg-gray-600">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent className="max-h-[400px] overflow-auto">
              {Array.from(new Set(filteredVehicles.map((v: any) => v.ModelYear)))
               .sort((a, b) =>Number(b)  - Number(a))
                .map((year: any) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>

          {/* Manufacturer Filter */}
          <Select value={filters.make} onValueChange={(make) => setFilters((pre) => ({ ...pre, make }))}>
            <SelectTrigger className="w-[180px] bg-orange-600">
              <SelectValue placeholder="Select Manufacturer" />
            </SelectTrigger>
            <SelectContent className="max-h-[400px] overflow-auto">
              {Array.from(new Set(filteredVehicles.map((v: any) => v.Make))).map((make: any) => (
                <SelectItem key={make} value={make}>
                  {make}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Country Filter */}
          <Select value={filters.country} onValueChange={(country) => setFilters((pre) => ({ ...pre, country }))}>
            <SelectTrigger className="w-[180px] bg-purple-600">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent className="max-h-[400px] overflow-auto">
              {Array.from(new Set(filteredVehicles.map((v: any) => v.County))).map((county: any) => (
                <SelectItem key={county} value={county}>
                  {county}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Vehicle Type Filter */}
          <Select value={filters.vehicleType} onValueChange={(type) => setFilters((pre) => ({ ...pre, vehicleType: type }))}>
            <SelectTrigger className="w-[180px] bg-blue-600">
              <SelectValue placeholder="Select Vehicle Type" />
            </SelectTrigger>
            <SelectContent className="max-h-[400px] overflow-auto">
              {Array.from(new Set(filteredVehicles.map((v: any) => v.ElectricVehicleType))).map((type: any) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Reset Button */}
          {filters.country || filters.vehicleType || filters.year || filters.make ? (
            <Button variant="outline" onClick={() => setFilters({ year: "", make: "", vehicleType: "", country: "" })}>
              Reset <IoMdClose />
            </Button>
          ) : null}
        </div>


        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  )
}
