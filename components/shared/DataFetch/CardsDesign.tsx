import { Car, Home, LucideMapPinHouse, LucideMoveDiagonal, WholeWord } from "lucide-react"
import Image from "next/image"


const CardsDesign = ({filteredVehicles}:{filteredVehicles:VehicleT[]}) => {

    
  return (
    <div className="grid lg:grid-cols-4 grid-cols-1 sm:grid-cols-2 gap-4 items-center  p-4 rounded-md w-full mx-auto">
        <div className="bg-purple-600 shadow-lg text-white p-3 w-full rounded-md  ">
            <p>Manufacturing Companies</p>
            <div className="flex gap-2 justify-between items-center pt-2">
            <Home />
            <p className="text-lg  pr-2">{Array.from(new Set(filteredVehicles.map(vehicle=>vehicle.Make))).length}</p>
            </div>
        </div>
        <div className="bg-sky-600 shadow-lg text-white p-3 w-full rounded-md ">
            <p>Total Manufactured Vehicles</p>
            <div className="flex gap-2 justify-between items-center pt-2">
            <Car />
            <p className="text-lg  pr-2">{filteredVehicles.map(vehicle=>vehicle.Make).length}</p>
            </div>
        </div>
        <div className="bg-amber-600 shadow-lg text-white p-3 w-full rounded-md ">
            <p>Total Manufacturing Countries </p>
            <div className="flex gap-2 justify-between items-center pt-2">
            <WholeWord />
            <p className="text-lg  pr-2">{Array.from(new Set(filteredVehicles.map(vehicle=>vehicle.County))).length}</p>
            </div>
        </div>
        <div className="bg-violet-600 shadow-lg text-white p-3 w-full rounded-md ">
            <p>Total Modals </p>
            <div className="flex gap-2 justify-between items-center pt-2">
            <LucideMoveDiagonal/>
            <p className="text-lg  pr-2">{Array.from(new Set(filteredVehicles.map(vehicle=>vehicle.Model))).length}</p>
            </div>
        </div>
    </div>
  )
}

export default CardsDesign