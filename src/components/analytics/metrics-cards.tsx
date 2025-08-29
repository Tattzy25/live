import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUpIcon, MessageSquareIcon, UsersIcon, ClockIcon } from "lucide-react"

const metrics = [
  {
    title: "Total Conversations",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: MessageSquareIcon,
    description: "vs last month"
  },
  {
    title: "Active Users",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: UsersIcon,
    description: "vs last month"
  },
  {
    title: "Avg Response Time",
    value: "2.3s",
    change: "-15.3%",
    trend: "down",
    icon: ClockIcon,
    description: "vs last month"
  },
  {
    title: "Resolution Rate",
    value: "94.2%",
    change: "+3.1%",
    trend: "up",
    icon: TrendingUpIcon,
    description: "vs last month"
  }
]

export function MetricsCards() {
  return (
    <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <Card key={metric.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium truncate pr-2">
                {metric.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={`inline-flex items-center ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </span>
                {' '}{metric.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}