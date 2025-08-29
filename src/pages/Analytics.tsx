import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { DownloadIcon } from "lucide-react"
import { MetricsCards } from "@/components/analytics/metrics-cards"
import { ConversationsChart } from "@/components/analytics/conversations-chart"
import { ResponseTimesChart } from "@/components/analytics/response-times-chart"
import { UserSatisfactionChart } from "@/components/analytics/user-satisfaction-chart"



export default function Analytics() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-lg font-semibold">Analytics</h1>
        <div className="ml-auto flex items-center gap-2">
          <Select defaultValue="7d">
            <SelectTrigger className="w-24 sm:w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <DownloadIcon className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="sm:hidden">
            <DownloadIcon className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Analytics Dashboard</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Monitor your chatbot performance and user interactions.
          </p>
        </div>

        {/* Overview Cards */}
        <MetricsCards />

        {/* Charts Grid */}
        <div className="grid gap-4 sm:gap-6 xl:grid-cols-2">
          <ConversationsChart />
          <ResponseTimesChart />
        </div>

        {/* User Satisfaction Trend */}
        <UserSatisfactionChart />
      </main>
    </div>
  );
}