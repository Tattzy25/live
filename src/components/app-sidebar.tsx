import * as React from "react"
import {
  BotIcon,
  BarChartIcon,
  BookOpenIcon,
  PaletteIcon,
  SettingsIcon,
  MessageSquareIcon,
  HomeIcon,
  HelpCircleIcon,
  SearchIcon,
} from "lucide-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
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

const data = {
  user: {
    name: "Admin User",
    email: "admin@company.com",
    avatar: "/avatars/admin.jpg",
  },
  navMain: [
    {
      title: "Hub",
      url: "/",
      icon: HomeIcon,
    },
    {
      title: "Knowledge",
      url: "/knowledge",
      icon: BookOpenIcon,
    },
    {
      title: "Appearance",
      url: "/appearance",
      icon: PaletteIcon,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: SettingsIcon,
    },
    {
      title: "Analytics",
      url: "/analytics",
      icon: BarChartIcon,
    },
    {
      title: "Live Chat",
      url: "/live-chat",
      icon: MessageSquareIcon,
    },
  ],
  navSecondary: [
    {
      title: "Get Help",
      url: "#",
      icon: HelpCircleIcon,
    },
    {
      title: "Search",
      url: "#",
      icon: SearchIcon,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar 
      collapsible="offcanvas" 
      {...props}
      role="navigation"
      aria-label="Main navigation sidebar"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a 
                href="/"
                aria-label="AI Chatbot - Go to home page"
                title="AI Chatbot Home"
              >
                <BotIcon className="h-5 w-5" aria-hidden="true" />
                <span className="text-base font-semibold">AI Chatbot</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Primary navigation">
          <NavMain items={data.navMain} />
        </nav>
        <nav aria-label="Secondary navigation" className="mt-auto">
          <NavSecondary items={data.navSecondary} className="mt-auto" />
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
