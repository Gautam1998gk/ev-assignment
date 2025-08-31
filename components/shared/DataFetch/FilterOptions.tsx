"use client"
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react";
import { FiFilter } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
import CardsDesign from "./CardsDesign";
import Charts from "./Charts";
import { DataTable } from "../Table/data-table";
import { EVColumns } from "../Table/Columns";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FilterOptions = ({ type }: { type?: string }) => {
    const [vehicles, setVehicles] = useState<VehicleT[]>([]);
    const [filteredVehicles, setFilteredVehicles] = useState<VehicleT[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filters, setFilters] = useState({
        year: "",
        make: "",
        vehicleType: "",
        country: "",
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("/data/vehicles.json");
                if (!response.ok) throw new Error("Failed to fetch data.");
                const data = await response.json();
                setVehicles(data);
                setFilteredVehicles(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const filtered = vehicles.filter((vehicle) => {
            return (
                (filters.year === "" || vehicle.ModelYear === filters.year) &&
                (filters.make === "" || vehicle.Make === filters.make) &&
                (filters.vehicleType === "" ||
                    vehicle.ElectricVehicleType === filters.vehicleType) &&
                (filters.country === "" || vehicle.County === filters.country)
            );
        });
        setFilteredVehicles(filtered);
    }, [filters, vehicles]);

    if (loading)
        return (
            <div className="flex justify-center items-center">
                <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-800 animate-spin"></div>
            </div>
        );
    if (error)
        return <p className="text-center text-red-500 mt-10">{error}</p>;

    // 🔹 unique filter values
    const years = Array.from(new Set(vehicles.map((v) => v.ModelYear))).sort(
        (a, b) => Number(b) - Number(a)
    );
    const makes = Array.from(new Set(vehicles.map((v) => v.Make)));
    const vehicleTypes = Array.from(new Set(vehicles.map((v) => v.ElectricVehicleType)));
    const countries = Array.from(new Set(vehicles.map((v) => v.County)));

    const resetFilters = () => {
        setFilters({ year: "", make: "", vehicleType: "", country: "" });
    };

    return (
        <>
            {type === "Table" ? (
                <div className="border-2 shadow-md p-2">
                    <DataTable
                        setFilters={setFilters}
                        filters={filters}
                        columns={EVColumns}
                        data={filteredVehicles}
                    />
                </div>
            ) : (
                <>
                    {/* 🔹 Filter Bar */}
                    <div className="bg-white p-4 rounded-xl shadow-lg space-y-3">
                        <div className="font-semibold">Select filters to reflect charts:</div>

                        <div className="flex flex-wrap gap-4 items-center">
                            {/* Year Filter */}
                            <Select
                                onValueChange={(val) =>
                                    setFilters((prev) => ({ ...prev, year: val }))
                                }
                            >
                                <SelectTrigger className="w-[160px]">
                                    <SelectValue placeholder="Year" />
                                </SelectTrigger>
                                <SelectContent>
                                    {years.map((y) => (
                                        <SelectItem key={y} value={y}>
                                            {y}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Manufacturer Filter */}
                            <Select
                                onValueChange={(val) =>
                                    setFilters((prev) => ({ ...prev, make: val }))
                                }
                            >
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Manufacturer" />
                                </SelectTrigger>
                                <SelectContent>
                                    {makes.map((m) => (
                                        <SelectItem key={m} value={m}>
                                            {m}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Country Filter */}
                            <Select
                                onValueChange={(val) =>
                                    setFilters((prev) => ({ ...prev, country: val }))
                                }
                            >
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Country" />
                                </SelectTrigger>
                                <SelectContent>
                                    {countries.map((c) => (
                                        <SelectItem key={c} value={c}>
                                            {c}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Vehicle Type Filter */}
                            <Select
                                onValueChange={(val) =>
                                    setFilters((prev) => ({ ...prev, vehicleType: val }))
                                }
                            >
                                <SelectTrigger className="w-[220px]">
                                    <SelectValue placeholder="Vehicle Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {vehicleTypes.map((t) => (
                                        <SelectItem key={t} value={t}>
                                            {t}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Reset Button */}
                            {(filters.year ||
                                filters.make ||
                                filters.country ||
                                filters.vehicleType) && (
                                    <Button
                                        variant="destructive"
                                        onClick={resetFilters}
                                        className="flex items-center gap-2"
                                    >
                                        Reset <IoMdClose />
                                    </Button>
                                )}
                        </div>

                        {/* 🔹 Active Filters as Chips */}
                        <div className="flex flex-wrap gap-2 mt-2">
                            {Object.entries(filters).map(
                                ([key, val]) =>
                                    val && (
                                        <Badge
                                            key={key}
                                            className="px-3 py-1 flex items-center gap-1 bg-blue-100 text-blue-800"
                                        >
                                            {key}: {val}
                                            <IoMdClose
                                                className="cursor-pointer"
                                                onClick={() =>
                                                    setFilters((prev) => ({ ...prev, [key]: "" }))
                                                }
                                            />
                                        </Badge>
                                    )
                            )}
                        </div>
                    </div>

                    {/* Existing Cards + Charts */}
                    <CardsDesign filteredVehicles={filteredVehicles} />
                    <Charts filteredVehicles={filteredVehicles} />
                </>
            )}
        </>
    );
};

export default FilterOptions