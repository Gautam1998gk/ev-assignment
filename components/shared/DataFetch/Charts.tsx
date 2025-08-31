"use client"

import * as React from "react"
import { CartesianGrid, Label, LabelList, Line, LineChart, Pie, PieChart } from "recharts"
import { Bar, BarChart, XAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"


export const description = "A donut chart with text"

const chartColors = ["var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
]

const chartConfig = {
    total: {
        label: "total",
    },
    chrome: {
        label: "Battery Electric Vehicle (BEV)",
        color: "hsl(var(--chart-1))",
    },
    safari: {
        label: "Plug-in Hybrid Electric Vehicle (PHEV)",
        color: "hsl(var(--chart-2))",
    },
    firefox: {
        label: "Clean Alternative Fuel Vehicle Eligible",
        color: "hsl(var(--chart-3))",
    },
    edge: {
        label: "Eligibility unknown as battery range has not been researched",
        color: "hsl(var(--chart-4))",
    },
    other: {
        label: "Not eligible due to low battery range",
        color: "hsl(var(--chart-5))",
    },
} satisfies ChartConfig

const chartConfig1 = {
    total: {
        label: "total",
    },
    chrome: {
        label: "KIA",
        color: "hsl(var(--chart-1))",
    },
    safari: {
        label: "TESLA",
        color: "hsl(var(--chart-2))",
    },
    firefox: {
        label: "Firefox",
        color: "hsl(var(--chart-3))",
    },
    edge: {
        label: "Edge",
        color: "hsl(var(--chart-4))",
    },
    other: {
        label: "Other",
        color: "hsl(var(--chart-5))",
    },
} satisfies ChartConfig

const chartColors1 = ["var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
    "var(--color-chrome)",
    "var(--color-safari)",
    "var(--color-firefox)",
    "var(--color-edge)",
    "var(--color-other)",
]
export function TypeChart({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const years = Array.from(new Set(filteredVehicles.map(veh => veh.ModelYear))).sort((a, b) => Number(a) - Number(b))
    const chartDta = filteredVehicles.reduce((acc, veh) => {
        const existingType = acc.find((item) => item.type === veh.ElectricVehicleType);

        if (existingType) {
            existingType.total += 1;
        } else {
            acc.push({ type: veh.ElectricVehicleType, total: 1, fill: chartColors[acc.length] });
        }

        return acc;
    }, [] as { type: string; total: number, fill: string }[]);


    return (
        <Card className="flex flex-col">
            <CardHeader className="items-center pb-0">
                <CardTitle>Electric Vehicle Type</CardTitle>
                <CardDescription>{years.length > 1 ? `${years[0]} - ${years[years.length - 1]}` : years[0]}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square max-h-[250px]"
                >
                    <PieChart>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={chartDta}
                            dataKey="total"
                            nameKey="type"
                            innerRadius={50}
                            strokeWidth={5}
                        >
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy}
                                                    className="fill-foreground text-3xl font-bold"
                                                >
                                                    {filteredVehicles.length}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) + 24}
                                                    className="fill-muted-foreground"
                                                >
                                                    Vehicle Type
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
export function CAFVChart({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const years = Array.from(new Set(filteredVehicles.map(veh => veh.ModelYear))).sort((a, b) => Number(a) - Number(b))
    const chartDta = filteredVehicles.reduce((acc, veh) => {
        const existingType = acc.find((item) => item.cafv === veh["CleanAlternativeFuelVehicle(CAFV)Eligibility"]);

        if (existingType) {
            existingType.total += 1;
        } else {
            acc.push({ cafv: veh["CleanAlternativeFuelVehicle(CAFV)Eligibility"], total: 1, fill: chartColors[acc.length + 2] });
        }

        return acc;
    }, [] as { cafv: string; total: number, fill: string }[]);


    return (
        <Card className="flex flex-col">
            <CardHeader className="items-center pb-0">
                <CardTitle>CAFV Eligibility</CardTitle>
                <CardDescription>{years.length > 1 ? `${years[0]} - ${years[years.length - 1]}` : years[0]}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square max-h-[250px]"
                >
                    <PieChart>
                        <ChartTooltip
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={chartDta}
                            dataKey="total"
                            nameKey="cafv"
                            innerRadius={55}
                            strokeWidth={5}
                        >
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy}
                                                    className="fill-foreground text-3xl font-bold"
                                                >
                                                    {filteredVehicles.length}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) + 24}
                                                    className="fill-muted-foreground"
                                                >
                                                    Vehicle Type
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

export function MarketShare({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const years = Array.from(new Set(filteredVehicles.map(veh => veh.ModelYear))).sort((a, b) => Number(a) - Number(b))
    const marketShareData = filteredVehicles.reduce((acc, veh) => {
        let existingMake = acc.find((item) => item.make === veh.Make);
        if (!existingMake) {
            existingMake = {
                make: veh.Make,
                total: 0
            };
            acc.push(existingMake);
        }

        existingMake.total += 1;

        return acc;
    }, [] as { make: string; total: number }[]);

    const totalVehicles = marketShareData.reduce((sum, item) => sum + item.total, 0);

    const sortedManufacturers = marketShareData.sort((a, b) => b.total - a.total);

    const topFive = sortedManufacturers.slice(0, 5);
    const othersTotal = sortedManufacturers.slice(5).reduce((sum, item) => sum + item.total, 0);

    const finalChartData = [
        ...topFive.map((item, index) => ({
            make: item.make,
            percentage: parseFloat(((item.total / totalVehicles) * 100).toFixed(2)),
            fill: chartColors[index % chartColors.length],
        })),
        {
            make: "Others",
            percentage: parseFloat(((othersTotal / totalVehicles) * 100).toFixed(2)),
            fill: chartColors[1],
        },
    ];


    return (
        <Card className="flex flex-col">
            <CardHeader className="items-center pb-0">
                <CardTitle>Manufacturers Market Share</CardTitle>
                <CardDescription>{years.length > 1 ? `${years[0]} - ${years[years.length - 1]}` : years[0]}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square max-h-[320px]"
                >
                    <PieChart>
                        <ChartTooltip
                            content={<ChartTooltipContent nameKey="percentage" hideLabel />}
                        />
                        <Pie
                            data={finalChartData}
                            dataKey="percentage"
                            nameKey="make"
                        >
                            <LabelList
                                dataKey="make"
                                className="fill-background"
                                stroke="none"
                                fontSize={12}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
export function CountryRegChart({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const years = Array.from(new Set(filteredVehicles.map(veh => veh.ModelYear))).sort((a, b) => Number(a) - Number(b))
    const chartDta = filteredVehicles.reduce((acc, veh) => {
        const existingType = acc.find((item) => item.County === veh.County);

        if (existingType) {
            existingType.total += 1;
        } else {
            acc.push({ County: veh.County, total: 1, fill: chartColors1[acc.length] });
        }

        return acc;
    }, [] as { County: string; total: number, fill: string }[]);

    return (
        <Card>
            <CardHeader className="items-center pb-0">
                <CardTitle>Country Most Manufacturing</CardTitle>
                <CardDescription>{years.length > 1 ? `${years[0]} - ${years[years.length - 1]}` : years[0]}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig1} className="h-[300px] w-full">
                    <BarChart accessibilityLayer data={chartDta}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="County"
                            tickLine={false}
                            tickMargin={8}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />
                        <Bar dataKey="total" radius={4} >
                            <LabelList dataKey="total" position="center" style={{ fill: 'white', fontSize: 12}} />
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
export function MakeChart({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const years = Array.from(new Set(filteredVehicles.map(veh => veh.ModelYear))).sort((a, b) => Number(a) - Number(b))
    const chartDta = filteredVehicles.reduce((acc, veh) => {
        const existingType = acc.find((item) => item.make === veh.Make);

        if (existingType) {
            existingType.total += 1;
        } else {
            acc.push({ make: veh.Make, total: 1, fill: chartColors1[acc.length] });
        }

        return acc;
    }, [] as { make: string; total: number, fill: string }[]);

    return (
        <Card>
            <CardHeader className="items-center pb-0">
                <CardTitle>Manufactured Products Vs Company</CardTitle>
                <CardDescription>{years.length > 1 ? `${years[0]} - ${years[years.length - 1]}` : years[0]}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig1} className="h-[300px] w-full">
                    <BarChart accessibilityLayer data={chartDta}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="make"
                            tickLine={false}
                            tickMargin={8}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />
                             <Bar dataKey="total" radius={4}/>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
export function ModelChart({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const years = Array.from(new Set(filteredVehicles.map(veh => veh.ModelYear))).sort((a, b) => Number(a) - Number(b))
    const chartData = filteredVehicles.reduce((acc, veh) => {
        const existingMake = acc.find((item) => item.make === veh.Make);

        if (existingMake) {
            existingMake.models.add(veh.Model);
        } else {
            acc.push({
                make: veh.Make,
                models: new Set([veh.Model]),
                fill: chartColors1[acc.length % chartColors1.length],
            });
        }

        return acc;
    }, [] as { make: string; models: Set<string>; fill: string }[]);
    const finalChartData = chartData.map(item => ({
        make: item.make,
        models: item.models.size,
        fill: item.fill,
    }));

    return (
        <Card>
            <CardHeader className="items-center pb-0">
                <CardTitle>Manufactured Company VS Total Models</CardTitle>
                <CardDescription>{years.length > 1 ? `${years[0]} - ${years[years.length - 1]}` : years[0]}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig1} className="h-[300px] w-full">
                    <BarChart accessibilityLayer data={finalChartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="make"
                            tickLine={false}
                            tickMargin={8}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />
                         <Bar dataKey="models" radius={4}>
                        <LabelList dataKey="models" position="center" style={{ fill: 'white', fontSize: 14 }} />
                    </Bar>
                      
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

const Charts = ({ filteredVehicles }: { filteredVehicles: VehicleT[] }) => {
    return (<div className="space-y-2">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-2">
            <TypeChart filteredVehicles={filteredVehicles} />
            <CAFVChart filteredVehicles={filteredVehicles} />
        </div>
        <MakeChart filteredVehicles={filteredVehicles} />
        <div className="grid md:grid-cols-6 grid-cols-1 gap-2 h-full">
            <div className=" md:col-span-2 col-span-1 h-full">
                <MarketShare filteredVehicles={filteredVehicles} />
            </div>
            <div className="md:col-span-4 col-span-1 h-full">
                <PowerChart filteredVehicles={filteredVehicles} />
            </div>
        </div>
        <CountryRegChart filteredVehicles={filteredVehicles} />
        <ModelChart filteredVehicles={filteredVehicles} />
    </div>)
}



export function PowerChart({ filteredVehicles }: { filteredVehicles: VehicleT[] }) {
    const [filteredVehiclesU, setFilteredVehiclesU] = React.useState<VehicleT[]>([]);
    const [filters, setFilters] = React.useState({
        model: "",
        make: filteredVehicles[0]?.Make,
    });

    React.useEffect(() => {
        const filtered = filteredVehicles.filter((vehicle) => {
            return (
                (filters.model === "" || filters.model === "0000" || vehicle.Model === filters.model) &&
                (filters.make === "" || vehicle.Make === filters.make)
            );
        });
        setFilteredVehiclesU(filtered);
    }, [filters, filteredVehicles]);

    const chartData = React.useMemo(() => {
        const powerMap = new Map<number, string[]>();

        filteredVehiclesU.forEach((vehicle) => {
            const power = vehicle.ElectricRange || 0;
            if (!powerMap.has(power)) {
                powerMap.set(power, []);
            }
            powerMap.get(power)!.push(vehicle.Model);
        });

        return Array.from(powerMap.entries()).map(([power, models]) => ({
            power,
            models: Array.from(new Set(models)),
        })).sort((a, b) => a.power - b.power);

    }, [filteredVehiclesU]);


    return (
        <Card>
            <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
                <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
                    <CardTitle>Line Chart - Interactive <span className="mx-2"> Models VS Power</span></CardTitle>
                    <CardDescription>
                        Select the Manufacture/Model to get the Electric power vs Models
                    </CardDescription>
                </div>
                <div className="flex px-6 py-5 sm:py-6 gap-2 ">
                    <Select value={filters.make} onValueChange={(val) => setFilters(pre => ({ ...pre, "make": val }))}>
                        <SelectTrigger className="max-w-[180px]">
                            <SelectValue placeholder="Select Comapny " />
                        </SelectTrigger>
                        <SelectContent>
                            {Array.from(new Set(filteredVehicles.map((v) => v.Make))).map((make) => (
                                <SelectItem key={make} value={make}>
                                    {make}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select value={filters.model} onValueChange={(val) => setFilters(pre => ({ ...pre, "model": val }))}>
                        <SelectTrigger className="max-w-[180px]">
                            <SelectValue placeholder=" Slelect model" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value={"0000"}>
                                All
                            </SelectItem>
                            {Array.from(new Set(filteredVehiclesU.map((v) => v.Model))).map((make) => (
                                <SelectItem key={make} value={make}>
                                    {make}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                </div>
            </CardHeader>
            <CardContent className="px-2 sm:p-6">
                <ChartContainer
                    config={chartConfig1}
                    className="aspect-auto h-[250px] w-full"
                >
                    <LineChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="power"
                            name="models"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            minTickGap={32}
                        />

                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    className="w-[150px]"
                                    nameKey="power"
                                    labelFormatter={(value) => {
                                        const modelsData = chartData.find(model => model.power === value)
                                        const models = modelsData?.models.join(", ") || "No models available";
                                        return models
                                    }}
                                />
                            }
                        />
                        <Line
                            type="monotone"
                            strokeWidth={2}
                            dataKey="power"
                            stroke="#8884d8"
                            dot={true}
                        />

                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}

export default Charts