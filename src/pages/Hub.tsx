import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { SettingsIcon } from "lucide-react";
import { StatsCards } from "@/components/hub/stats-cards";
import { QuickActions } from "@/components/hub/quick-actions";
import { RecentActivity } from "@/components/hub/recent-activity";

export default function Hub() {

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-lg font-semibold">Dashboard Hub</h1>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <SettingsIcon className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Button variant="outline" size="sm" className="sm:hidden">
            <SettingsIcon className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Welcome back!</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Manage your AI chatbots and monitor performance from your central hub.
          </p>
        </div>

        {/* Stats Cards */}
        <StatsCards />

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {/* Quick Actions */}
          <QuickActions />

          {/* Recent Activity */}
          <RecentActivity />
        </div>
      </main>
    </div>
  );
}