import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Users, Clock, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  className?: string
}

export function StatsCards({ className }: StatsCardsProps) {
  const stats = [
    {
      title: "Total Conversations",
      value: "2,847",
      description: "+12% from last month",
      icon: MessageSquare,
      trend: "+12%"
    },
    {
      title: "Active Users",
      value: "1,234",
      description: "+8% from last month",
      icon: Users,
      trend: "+8%"
    },
    {
      title: "Avg Response Time",
      value: "1.2s",
      description: "-0.3s from last month",
      icon: Clock,
      trend: "-0.3s"
    },
    {
      title: "Resolution Rate",
      value: "94.5%",
      description: "+2.1% from last month",
      icon: TrendingUp,
      trend: "+2.1%"
    }
  ]

  return (
    <div className={`grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${className || ''}`}>
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium truncate pr-2">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}