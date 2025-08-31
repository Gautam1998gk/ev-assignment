"use client"

import * as React from "react"
import {
  Command,
  Frame,
  LifeBuoy,
  LucideIcon,
  Map,
  PieChart,
  Send,

  Table,
  Upload,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
/* import { NavProjects } from "@/components/nav-projects"
import { NavSecondary } from "@/components/nav-secondary" */
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { DashIcon } from "@radix-ui/react-icons"

const data = {
  user: {
    name: "Gowtham",
    email: "gowtham@gmail.com",
    avatar: "/assets/userG.png",
  },
  navMain: [
    {
      title: "DashBoard",
      url: "/",
      icon: DashIcon as LucideIcon,
    },
    {
      title: "Data Table",
      url: "table",
      icon: Table as LucideIcon,
    },
    {
      title: "Upload CSV Data",
      url: "/upload",
      icon: Upload as LucideIcon,
      isActive: true,
    },
  ],
  navSecondary: [
    {
      title: "Support",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "Feedback",
      url: "#",
      icon: Send,
    },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">EV</span>
                  <span className="truncate text-xs">Dashboard</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
       {/*  <NavProjects projects={data.projects} /> */}
       {/*  <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
