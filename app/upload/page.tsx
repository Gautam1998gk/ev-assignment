import { UploadForm } from "@/components/shared/UploadForm";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Home() {

  return (<div className=" p-2 border  border-gray-400 w-full shadow-md">
    <div className="flex gap-2 items-center">
      <SidebarTrigger />
      <h4 className=""> Upload CSV File if dashboard data not available(Default data available) </h4>
    </div>
    <UploadForm />
  </div>
  );
}
